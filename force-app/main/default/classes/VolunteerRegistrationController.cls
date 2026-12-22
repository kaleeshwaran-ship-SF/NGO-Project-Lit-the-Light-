public without sharing class VolunteerRegistrationController {

    // Creates a Volunteer Details Contact for the registration form.
    // Runs without sharing so the guest user can save the record without needing to read it back.
    @AuraEnabled
    public static void createVolunteer(Map<String, Object> data) {
        Contact volunteer = new Contact(
            RecordTypeId = Schema.SObjectType.Contact.getRecordTypeInfosByDeveloperName()
                .get('Volunteer_Details').getRecordTypeId(),
            Salutation = (String) data.get('Salutation'),
            FirstName = (String) data.get('FirstName'),
            LastName = (String) data.get('LastName'),
            Phone = (String) data.get('Phone'),
            Email = (String) data.get('Email'),
            MailingCity = (String) data.get('MailingCity'),
            MailingState = (String) data.get('MailingState'),
            MailingPostalCode = (String) data.get('MailingPostalCode'),
            Qualification__c = (String) data.get('Qualification__c'),
            Blood_Group__c = (String) data.get('Blood_Group__c'),
            Gender__c = (String) data.get('Gender__c'),
            Occupation__c = (String) data.get('Occupation__c'),
            Disability_ID_Number__c = (String) data.get('Disability_ID_Number__c'),
            Area_of_Interest__c = (String) data.get('Area_of_Interest__c')
        );

        if (data.get('Age__c') != null) {
            volunteer.Age__c = Decimal.valueOf(String.valueOf(data.get('Age__c')));
        }

        try {
            insert volunteer;
        } catch (DmlException e) {
            StatusCode code = e.getDmlType(0);
            String message = e.getDmlMessage(0);
            if (code == StatusCode.DUPLICATES_DETECTED || code == StatusCode.DUPLICATE_VALUE) {
                message = 'This email ID or mobile number is already registered. Please check your details.';
            }
            // setMessage is needed, otherwise the page only shows "Script-thrown exception".
            AuraHandledException error = new AuraHandledException(message);
            error.setMessage(message);
            throw error;
        }
    }
}
