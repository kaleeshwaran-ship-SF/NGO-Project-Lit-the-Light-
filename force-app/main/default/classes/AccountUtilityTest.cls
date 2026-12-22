@isTest
public class AccountUtilityTest {
    
    
    @testSetup()
    public static void loadData(){
        List<Account> accList = new List<Account>();
        accList.add(new Account(Name = 'Test1'));
        accList.add(new Account(Name = 'Test2'));
        accList.add(new Account(Name = 'Test3'));
        accList.add(new Account(Name = 'Test4'));
        Insert accList;
        
        List<Contact> conList = new List<Contact>();
        conList.add(new Contact(LastName = 'Test1', AccountId = accList[0].Id));
        conList.add(new Contact(LastName = 'Test2', AccountId = accList[1].Id));
        conList.add(new Contact(LastName = 'Test3', AccountId = accList[2].Id));
        conList.add(new Contact(LastName = 'Test4'));
        Insert conList;
        
        List<Opportunity> oppList = new List<Opportunity>();
        oppList.add(new Opportunity(Name = 'Test1', AccountId = accList[0].Id, StageName = 'Prospecting', CloseDate = Date.today().addDays(30)));
        oppList.add(new Opportunity(Name = 'Test2', AccountId = accList[1].Id, StageName = 'Prospecting', CloseDate = Date.today().addDays(30)));
        oppList.add(new Opportunity(Name = 'Test3', AccountId = accList[2].Id, StageName = 'Prospecting', CloseDate = Date.today().addDays(30)));
        oppList.add(new Opportunity(Name = 'Test3', StageName = 'Prospecting', CloseDate = Date.today().addDays(30)));
        Insert oppList;
        
        //To check whether the data has been inserted 
        List<Account> accListNew =[Select Name, (Select LastName from Contacts), (Select
                                                                              Name, StageName, Amount from Opportunities) From Account];
        for(Account acc:accListNew)
        {
            if(acc.contacts.size()>0)
            {
                system.debug(acc.contacts);
            }
            if(acc.opportunities.size()>0)
            {
                system.debug(acc.Opportunities);
            }
        }
    }
    
    @isTest
    public static void getAccountsRelatedChildTest(){
        
       Integer result =  AccountUtility.getAccountsRelatedChild();
        System.debug(result);
       Assert.areEqual(6, result, 'Could not find records');
    }
    
   /* @isTest
    public static void clearAccountTest(){
       
        AccountUtility.clearAccount();
        List<Account> inactiveAccountList = [Select Name from Account where Status__c = 'Inactive'];
        Assert.areEqual(0, inactiveAccountList.size(), 'Could not find records');
    }*/
 
}