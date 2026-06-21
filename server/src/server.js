import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';

let server;
async function start(){
  try{
    await connectDatabase();
    server=app.listen(env.port,()=>logger.info(`API listening on port ${env.port}`));
  }catch(error){logger.error('Failed to start API',error);process.exit(1);}
}
async function shutdown(signal){
  logger.info(`${signal} received, shutting down`);
  if(server) server.close(async()=>{await disconnectDatabase();process.exit(0);});
  else process.exit(0);
}
process.on('SIGTERM',()=>shutdown('SIGTERM'));
process.on('SIGINT',()=>shutdown('SIGINT'));
process.on('unhandledRejection',(error)=>{logger.error('Unhandled rejection',error);shutdown('unhandledRejection');});
start();
