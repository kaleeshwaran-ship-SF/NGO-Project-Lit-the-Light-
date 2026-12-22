@isTest
private class VolunteerRegistrationControllerTest {

    @isTest
    static void createsVolunteerWithRecordType() {
        Map<String, Object> data = new Map<String, Object>{
            'LastName' => 'Tester',
            'Phone' => '9999999999',
            'Email' => 'tester@gmail.com',
            'MailingCity' => 'Chennai',
            'MailingState' => 'Tamil Nadu',
            'Blood_Group__c' => 'B+',
            'Area_of_Interest__c' => 'IT Team;Medical Team',
            'Age__c' => 23
        };

        Test.startTest();
        VolunteerRegistrationController.createVolunteer(data);
        Test.stopTest();

        Contact saved = [SELECT RecordType.DeveloperName, Age__c, Area_of_Interest__c FROM Contact WHERE LastName = 'Tester'];
        System.assertEquals('Volunteer_Details', saved.RecordType.DeveloperName);
        System.assertEquals(23, saved.Age__c);
        System.assertEquals('IT Team;Medical Team', saved.Area_of_Interest__c);
    }

    @isTest
    static void missingLastNameThrowsError() {
        try {
            VolunteerRegistrationController.createVolunteer(new Map<String, Object>());
            System.assert(false, 'Expected an error for a missing last name');
        } catch (AuraHandledException e) {
            System.assertNotEquals('Script-thrown exception', e.getMessage());
        }
    }
}
