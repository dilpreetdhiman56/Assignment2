import { employeeSchemas } from "../src/api/v1/validation/employeeValidation";
import { branchSchemas } from "../src/api/v1/validation/branchValidation";

describe("Employee Validation Schemas", () => {
  // ---- CREATE ----
  it("validates createEmployee schema", () => {
    const valid = {
      name: "Dilpreet",
      position: "Engineer",
      email: "dilpreet@ex.com",
      phone: "+1-204-555-1234",
      department: "IT",
      branchId: 1,
    };

    const invalid = {
      name: "A",
      position: "",
      email: "not-an-email",
      phone: "123",
      department: "",
      branchId: "x",
    };

    const ok = employeeSchemas.create.body.validate(valid);
    const bad = employeeSchemas.create.body.validate(invalid);

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- UPDATE ----
  it("validates updateEmployee schema", () => {
    const valid = { position: "IT Manager", phone: "2045556789" };
    const invalid = { phone: "abc123" };

    const ok = employeeSchemas.update.body.validate(valid);
    const bad = employeeSchemas.update.body.validate(invalid);

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- GET BY ID ----
  it("validates getById schema", () => {
    const ok = employeeSchemas.getById.params.validate({ id: 5 });
    const bad = employeeSchemas.getById.params.validate({ id: "Nav" });

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- GET BY BRANCH ----
  it("validates getByBranchId schema", () => {
    const ok = employeeSchemas.getByBranchId.params.validate({ branchId: 2 });
    const bad = employeeSchemas.getByBranchId.params.validate({ branchId: "x" });

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- GET BY DEPARTMENT ----
  it("validates getByDepartment schema", () => {
    const ok = employeeSchemas.getByDepartment.params.validate({
      department: "Finance",
    });
    const bad = employeeSchemas.getByDepartment.params.validate({
      department: "",
    });

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });
});

describe("Branch Validation Schemas", () => {
  // ---- CREATE ----
  it("validates createBranch schema", () => {
    const valid = {
      name: "Downtown Branch",
      address: "123 Main Street, Winnipeg, MB",
      phone: "204-555-7890",
    };

    const invalid = {
      name: "AB",
      address: "",
      phone: "123",
    };

    const ok = branchSchemas.create.body.validate(valid);
    const bad = branchSchemas.create.body.validate(invalid);

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- UPDATE ----
  it("validates updateBranch schema", () => {
    const valid = {
      name: "Uptown Branch",
      phone: "2045551234",
    };

    const invalid = {
      phone: "abc123",
    };

    const ok = branchSchemas.update.body.validate(valid);
    const bad = branchSchemas.update.body.validate(invalid);

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- GET BY ID ----
  it("validates getById schema", () => {
    const ok = branchSchemas.getById.params.validate({ id: 10 });
    const bad = branchSchemas.getById.params.validate({ id: "ten" });

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  // ---- DELETE ----
  it("validates delete schema", () => {
    const ok = branchSchemas.delete.params.validate({ id: 5 });
    const bad = branchSchemas.delete.params.validate({ id: null });

    expect(ok.error).toBeUndefined();
    expect(bad.error).toBeDefined();
  });
});
