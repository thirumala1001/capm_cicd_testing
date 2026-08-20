using {catalogservice as myexternalService} from './external/catalogservice';

// @(requires: 'authenticated-user')
service testingsrv {
    entity testingempSet as projection on myexternalService.empbioSet;
    // @(restrict:[
    //     {grant : ['READ', 'WRITE'], to : 'Admin'}
    // ]) 
    
    entity testingempFamilySet as projection on myexternalService.FamilyMembersSet;
}