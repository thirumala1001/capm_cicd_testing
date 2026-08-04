const cds = require('@sap/cds');

module.exports = async (srv) => {
    const employeesrv = await cds.connect.to('catalogservice');

    srv.on('READ', 'testingempSet', async(req, res) =>{
        results = [];
        results = await employeesrv.run([
            SELECT.from('empbioSet')
        ])
        return results;
        // results = await employeesrv.run(req.query);
    })
}

// srv.on('READ', 'empbioSet', async (req, res) => {
//     results = [];
//     results = await employeesrv.run([
//         SELECT.from('empbioSet').columns(e =>{
        // e.employeeId,
        // e.firstName,
        // e.lastName,
        // e.email,
        // e.phoneNumber,
        // e.joinDate,
        // e.jobId,
        // e.salary,
        // e.managerId,
        // e.departmentId,
        // e.maritalStatus,
        // e.familyMember_details (f=>{
        //     f.ItemempId,
        //     f.familyMemberName,
        //     f.familyMemberRelation,
        //     f.familyMemberAge
        // })
//     ])
// });