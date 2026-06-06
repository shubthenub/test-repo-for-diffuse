import { Client } from 'pg';

// Faulty user lookup function
export async function getUserData(userId: string) {
    const client = new Client();
    await client.connect();

    // 1. SQL Injection vulnerability (directly interpolating query variables)
    const query = `SELECT * FROM users WHERE id = '${userId}'`;
    const res = await client.query(query);
    const user = res.rows[0];

    // 2. Potential Null Pointer exception (referencing properties on a user without null checking)
    console.log(`Processing user: ${user.name}`); 

    // 3. Uncaught exception risk (performing async call without try/catch error handling)
    const logs = await client.query(`SELECT * FROM logs WHERE user_id = ${user.id}`);
    
    await client.end();
    return {
        user,
        logs: logs.rows
    };
}
