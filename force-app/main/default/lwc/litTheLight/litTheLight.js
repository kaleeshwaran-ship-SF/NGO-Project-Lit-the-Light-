import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import Toast from 'lightning/toast';
import createVolunteer from '@salesforce/apex/VolunteerRegistrationController.createVolunteer';
import LOGO from '@salesforce/resourceUrl/LitTheLightLogo';

import FUTURE_VOLUNTEER_OBJECT from '@salesforce/schema/Future_Volunteers__c';

export default class LitTheLight extends LightningElement {
    logoUrl = LOGO;
    successMessage = '';
    errorMessage = '';
    isSubmitting = false;

    // Store the full volunteer form values.
    volunteer = {
        joinFamily: '',
        salutation: '',
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        qualification: '',
        bloodGroup: '',
        mailingCity: '',
        occupation: '',
        gender: '',
        age: '',
        disabilityIdNumber: '',
        areaOfInterest: [],
        mailingPostalCode: '',
        mailingState: ''
    };

    // Store the future volunteer form values.
    futureVolunteer = {
        name: '',
        mobileNumber: '',
        address: ''
    };

    // Radio button options.
    joinOptions = [
        { label: 'Yes', value: 'Yes' },
        { label: 'May be Later', value: 'May be Later' }
    ];

    salutationOptions = [
        { label: 'Mr.', value: 'Mr.' },
        { label: 'Ms.', value: 'Ms.' },
        { label: 'Mrs.', value: 'Mrs.' },
        { label: 'Dr.', value: 'Dr.' }
    ];

    qualificationOptions = [
        { label: 'School', value: 'School' },
        { label: 'Graduate', value: 'Graduate' },
        { label: 'Post Graduate', value: 'Post Graduate' },
        { label: 'Other', value: 'Other' }
    ];

    bloodGroupOptions = [
        { label: 'A+', value: 'A+' },
        { label: 'A-', value: 'A-' },
        { label: 'B+', value: 'B+' },
        { label: 'B-', value: 'B-' },
        { label: 'AB+', value: 'AB+' },
        { label: 'AB-', value: 'AB-' },
        { label: 'O+', value: 'O+' },
        { label: 'O-', value: 'O-' },
    ];

    mailingCity = [
        { label: 'Chennai', value: 'Chennai' },
        { label: 'Coimbatore', value: 'Coimbatore' },
        { label: 'Madurai', value: 'Madurai' },
        { label: 'Tiruchirappalli', value: 'Tiruchirappalli' },
        { label: 'Salem', value: 'Salem' },
        { label: 'Ambattur', value: 'Ambattur' },
        { label: 'Tirunelveli', value: 'Tirunelveli' },
        { label: 'Tiruppur', value: 'Tiruppur' },
        { label: 'Tiruvottiyur', value: 'Tiruvottiyur' },
        { label: 'Thoothukkudi', value: 'Thoothukkudi' },
        { label: 'Nagercoil', value: 'Nagercoil' },
        { label: 'Thanjavur', value: 'Thanjavur' },
        { label: 'Pallavaram', value: 'Pallavaram' },
        { label: 'Dindigul', value: 'Dindigul' },
        { label: 'Vellore', value: 'Vellore' },
        { label: 'Tambaram', value: 'Tambaram' },
        { label: 'Cuddalore', value: 'Cuddalore' },
        { label: 'Kancheepuram', value: 'Kancheepuram' },
        { label: 'Alandur', value: 'Alandur' },
        { label: 'Erode', value: 'Erode' },
        { label: 'Tiruvannamalai', value: 'Tiruvannamalai' },
        { label: 'Kumbakonam', value: 'Kumbakonam' },
        { label: 'Rajapalayam', value: 'Rajapalayam' },
        { label: 'Kurichi', value: 'Kurichi' },
        { label: 'Madavaram', value: 'Madavaram' },
        { label: 'Pudukkottai', value: 'Pudukkottai' },
        { label: 'Hosur', value: 'Hosur' },
        { label: 'Ambur', value: 'Ambur' },
        { label: 'Karaikkudi', value: 'Karaikkudi' },
        { label: 'Neyveli', value: 'Neyveli' },
        { label: 'Nagapattinam', value: 'Nagapattinam' },
        { label: 'Others', value: 'Others' }
    ];

    stateOptions = [
        { label: 'Andaman and Nicobar Islands', value: 'Andaman and Nicobar Islands' },
        { label: 'Andhra Pradesh', value: 'Andhra Pradesh' },
        { label: 'Arunachal Pradesh', value: 'Arunachal Pradesh' },
        { label: 'Assam', value: 'Assam' },
        { label: 'Bihar', value: 'Bihar' },
        { label: 'Chandigarh', value: 'Chandigarh' },
        { label: 'Chhattisgarh', value: 'Chhattisgarh' },
        { label: 'Dadra and Nagar Haveli and Daman and Diu', value: 'Dadra and Nagar Haveli and Daman and Diu' },
        { label: 'Delhi', value: 'Delhi' },
        { label: 'Goa', value: 'Goa' },
        { label: 'Gujarat', value: 'Gujarat' },
        { label: 'Haryana', value: 'Haryana' },
        { label: 'Himachal Pradesh', value: 'Himachal Pradesh' },
        { label: 'Jammu and Kashmir', value: 'Jammu and Kashmir' },
        { label: 'Jharkhand', value: 'Jharkhand' },
        { label: 'Karnataka', value: 'Karnataka' },
        { label: 'Kerala', value: 'Kerala' },
        { label: 'Ladakh', value: 'Ladakh' },
        { label: 'Lakshadweep', value: 'Lakshadweep' },
        { label: 'Madhya Pradesh', value: 'Madhya Pradesh' },
        { label: 'Maharashtra', value: 'Maharashtra' },
        { label: 'Manipur', value: 'Manipur' },
        { label: 'Meghalaya', value: 'Meghalaya' },
        { label: 'Mizoram', value: 'Mizoram' },
        { label: 'Nagaland', value: 'Nagaland' },
        { label: 'Odisha', value: 'Odisha' },
        { label: 'Puducherry', value: 'Puducherry' },
        { label: 'Punjab', value: 'Punjab' },
        { label: 'Rajasthan', value: 'Rajasthan' },
        { label: 'Sikkim', value: 'Sikkim' },
        { label: 'Tamil Nadu', value: 'Tamil Nadu' },
        { label: 'Telangana', value: 'Telangana' },
        { label: 'Tripura', value: 'Tripura' },
        { label: 'Uttar Pradesh', value: 'Uttar Pradesh' },
        { label: 'Uttarakhand', value: 'Uttarakhand' },
        { label: 'West Bengal', value: 'West Bengal' },
    ];

    occupationOptions = [
        { label: 'Student', value: 'Student' },
        { label: 'Working', value: 'Working' },
        { label: 'Homemaker', value: 'Homemaker' },
        { label: 'Retired', value: 'Retired' },
    ];

    genderOptions = [
        { label: 'Male', value: 'Male' },
        { label: 'Female', value: 'Female' },
        { label: 'Other', value: 'Other' },
    ];

    areaOfInterestOptions = [
        { label: 'Scribe Team', value: 'Scribe Team' },
        { label: 'Reading session Team', value: 'Reading session Team' },
        { label: 'Career Development Team', value: 'Career Development Team' },
        { label: 'R&D Team', value: 'R&D Team' },
        { label: 'Livelihood Team', value: 'Livelihood Team' },
        { label: 'Soft Skill Training Team', value: 'Soft Skill Training Team' },
        { label: 'Admin team', value: 'Admin team' },
        { label: 'Awareness & Workshop Team', value: 'Awareness & Workshop Team' },
        { label: 'IT Team', value: 'IT Team' },
        { label: 'Medical Team', value: 'Medical Team' },
        { label: 'Social Media Team', value: 'Social Media Team' }
    ];

    // Display the full form when Yes is selected.
    get showVolunteerForm() {
        return this.volunteer.joinFamily === 'Yes';
    }

    // Display the short form when May be Later is selected.
    get showFutureVolunteerForm() {
        return this.volunteer.joinFamily === 'May be Later';
    }

    // Handle radio groups, comboboxes and regular inputs.
    handleChange(event) {
        const fieldName = event.target.dataset.field;
        const fieldValue = event.detail?.value ?? event.target.value;

        // Clear previous form data when the selection changes.
        if (fieldName === 'joinFamily') {
            this.resetVolunteerDetails();

            this.futureVolunteer = {
                name: '',
                mobileNumber: '',
                address: ''
            };
        }

        this.volunteer = {
            ...this.volunteer,
            [fieldName]: fieldValue
        };
        this.successMessage = '';
        this.errorMessage = '';
    }

    // Handle Area of Interest checkbox selections.
    handleAreaChange(event) {
        this.volunteer = {
            ...this.volunteer,
            areaOfInterest: event.detail.value
        };
        this.successMessage = '';
        this.errorMessage = '';
    }

    // Handle future volunteer inputs.
    handleFutureVolunteerChange(event) {
        const fieldName = event.target.dataset.field;

        this.futureVolunteer = {
            ...this.futureVolunteer,
            [fieldName]: event.target.value
        };
        this.successMessage = '';
        this.errorMessage = '';
    }

    // Validate displayed fields and return the labels of the invalid ones.
    getInvalidFieldLabels() {
        const fields = this.template.querySelectorAll(
            'lightning-input, lightning-combobox, lightning-textarea, ' +
            'lightning-radio-group, lightning-checkbox-group'
        );
        const invalid = [];

        fields.forEach(field => {
            if (!field.reportValidity()) {
                invalid.push(field.label);
            }
        });

        return invalid;
    }

    // Submit the appropriate form.
    async handleSubmit() {
        this.successMessage = '';
        this.errorMessage = '';

        if (this.isSubmitting) {
            return;
        }

        const joinChoice = this.volunteer.joinFamily;
        if (joinChoice !== 'Yes' && joinChoice !== 'May be Later') {
            this.errorMessage = 'Please select Yes or May be Later.';
            return;
        }

        const invalidLabels = this.getInvalidFieldLabels();
        if (invalidLabels.length) {
            this.errorMessage =
                'Please fix these fields: ' + invalidLabels.join(', ') + '.';
            return;
        }

        const hasBlankRequiredText =
            joinChoice === 'Yes'
                ? !this.volunteer.lastName.trim()
                : !this.futureVolunteer.name.trim() ||
                  !this.futureVolunteer.mobileNumber.trim() ||
                  !this.futureVolunteer.address.trim();

        if (hasBlankRequiredText) {
            this.errorMessage =
                'Please enter real details. Required fields cannot be only spaces.';
            return;
        }

        this.isSubmitting = true;

        try {
            if (joinChoice === 'Yes') {
                await this.createVolunteerRecord();
            } else {
                await this.createFutureVolunteerRecord();
            }
        } catch (error) {
            console.error('Record creation error:', error);

            const outputErrors = error.body?.output?.errors || [];
            const fieldErrors = Object.values(
                error.body?.output?.fieldErrors || {}
            ).reduce((allErrors, currentErrors) => {
                return allErrors.concat(currentErrors);
            }, []);
            const allErrors = outputErrors.concat(fieldErrors);
            const errorMessage =
                error.body?.message || error.message || '';
            const duplicateFound =
                allErrors.some(
                    item =>
                        item.errorCode === 'DUPLICATES_DETECTED' ||
                        item.errorCode === 'DUPLICATE_VALUE'
                ) || errorMessage.toLowerCase().includes('duplicate');

            this.errorMessage = duplicateFound
                ? 'This email ID or mobile number is already registered. Please check your details.'
                : 'Could not submit the form. ' +
                  (errorMessage || 'Please try again.');
            this.successMessage = '';
        } finally {
            this.isSubmitting = false;
        }
    }

    // Create a Contact record for an immediate volunteer.
    async createVolunteerRecord() {
        const data = {
            Salutation: this.volunteer.salutation || null,
            FirstName: this.volunteer.firstName.trim() || null,
            LastName: this.volunteer.lastName.trim(),
            Phone: this.volunteer.phone.trim() || null,
            Email: this.volunteer.email.trim() || null,
            MailingCity: this.volunteer.mailingCity || null,
            MailingPostalCode: this.volunteer.mailingPostalCode.trim() || null,
            MailingState: this.volunteer.mailingState.trim() || null,
            Occupation__c: this.volunteer.occupation || null,
            Gender__c: this.volunteer.gender || null,
            Age__c: this.volunteer.age === '' ? null : Number(this.volunteer.age),
            Disability_ID_Number__c:
                this.volunteer.disabilityIdNumber.trim() || null,
            Area_of_Interest__c:
                this.volunteer.areaOfInterest.join(';') || null,
            Qualification__c: this.volunteer.qualification || null,
            Blood_Group__c: this.volunteer.bloodGroup || null
        };

        // Saved through Apex so the guest user does not need read access to the new record.
        await createVolunteer({ data });
        this.successMessage = 'Volunteer registration submitted successfully!';
        this.errorMessage = '';
        Toast.show({
            label: 'Success',
            message: 'Volunteer registration submitted successfully!',
            variant: 'success'
        }, this);

        this.resetVolunteerDetails();
    }

    // Create a Future volunteer for someone planning to volunteer later.
    async createFutureVolunteerRecord() {
        const fields = {
            Name: this.futureVolunteer.name.trim(),
            Mobile_Number__c: this.futureVolunteer.mobileNumber.trim(),
            Address__c: this.futureVolunteer.address.trim()
        };

        await createRecord({
            apiName: FUTURE_VOLUNTEER_OBJECT.objectApiName,
            fields
        });

        this.successMessage =
            'Your interest has been registered successfully!';
        this.errorMessage = '';

        Toast.show({
            label: 'Success',
            message: 'Future Volunteer registration submitted successfully!',
            variant: 'success'
        }, this);

        this.futureVolunteer = {
            name: '',
            mobileNumber: '',
            address: ''
        };
    }

    // Clear the currently displayed form.
    handleClear() {
        if (this.showVolunteerForm) {
            this.resetVolunteerDetails();
        } else {
            this.futureVolunteer = {
                name: '',
                mobileNumber: '',
                address: ''
            };
        }
        this.successMessage = '';
        this.errorMessage = '';
    }

    // Reset volunteer fields but preserve the Yes/May be Later selection.
    resetVolunteerDetails() {
        this.volunteer = {
            ...this.volunteer,
            salutation: '',
            firstName: '',
            lastName: '',
            phone: '',
            email: '',
            qualification: '',
            bloodGroup: '',
            mailingCity: '',
            occupation: '',
            gender: '',
            age: '',
            disabilityIdNumber: '',
            areaOfInterest: [],
            mailingPostalCode: '',
            mailingState: ''
        };
    }
}