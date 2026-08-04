using {catalogservice as myexternalService} from './external/catalogservice';

service testingsrv {
    entity testingempSet as projection on myexternalService.empbioSet;
    
    entity testingempFamilySet as projection on myexternalService.FamilyMembersSet;
}