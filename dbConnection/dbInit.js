import BaseMySqlProvider from "./connection";

export default class Initialization {
  async createUserTable() {
    let is_external_connection = true;
    try {
      // appLogger.info(null, "Start of Repo: SystemRepo, Method: createApprovalTable");
      if (!connection) {
        is_external_connection = false;
        connection = await BaseMySqlProvider.getPoolConnectionTransaction();
      }
      const createTableQuery = `CREATE TABLE IF NOT EXISTS users (

    id INT PRIMARY KEY AUTO_INCREMENT,

    username VARCHAR(50)
    UNIQUE NOT NULL,

    fullname VARCHAR(100)
    NOT NULL,

    password VARCHAR(255)
    NOT NULL);`;
      await BaseMySqlProvider.executePromisedQueryFilterOkPacket(
        connection,
        createTableQuery,
      );
      console.log("Database initialized");
      return;
    } catch (error) {
      // appLogger.error(null, null, "Error while creating approval table", error);
      throw error;
    } finally {
      // appLogger.info(null, "End of Repo: SystemRepo, Method: createApprovalTable");
    }
  }
}