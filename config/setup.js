import AdminJS from "adminjs";
import AdminJSExpress from "@adminjs/express";
import * as AdminJSMongoose from "@adminjs/mongoose";
import session from "express-session";
import ConnectMongoDBSession from "connect-mongodb-session";

import { dark, light, noSidebar } from "@adminjs/themes";
import dotenv from "dotenv";

import User from "../models/user.js";
import Bus from "../models/bus.js";
import Ticket from "../models/ticket.js";
import { COOKIE_PASSWORD } from "./config.js";

dotenv.config();
AdminJS.registerAdapter(AdminJSMongoose);

const DEFAULT_ADMIN = {
  email: process.env.ADMIN_LOGIN_EMAIL,
  password: process.env.ADMIN_LOGIN_PASSWORD,
};

const authenticate = async (email, password) => {
  if (
    email === DEFAULT_ADMIN.email &&
    password === DEFAULT_ADMIN.password
  ) {
    return DEFAULT_ADMIN;
  }
  return null;
};

export const buildAdminJS = async (app) => {

  const admin = new AdminJS({
    resources: [
            { resource: User },
            {
                resource: Bus,
                options: {
                properties: {
                    seats: {
                    isVisible: false, // 🔥 THIS FIXES THE CRASH
                    },
                },
                },
            },
            { resource: Ticket },
            ],

    branding: {
      companyName: "Bus Booking",
      withMadeWithLove: false,
    },
    defaultTheme: dark.id,
    availableThemes: [dark, light, noSidebar],
    rootPath: "/admin",
  });

  const MongoDBStore = ConnectMongoDBSession(session);

  const sessionStore = new MongoDBStore({
    uri: process.env.MONGO_URI,
    collection: "sessions",
  });

  const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
    admin,
    {
      authenticate,
      cookieName: "adminjs",
      cookiePassword: COOKIE_PASSWORD,
    },
    null,
    {
      store: sessionStore,
      resave: false,
      saveUninitialized: false,
      secret: COOKIE_PASSWORD,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
      },
      name: "adminjs",
    }
  );

  app.use(admin.options.rootPath, adminRouter);
};




// import AdminJS, { App } from "adminjs"
// import AdminJSExpress from "@adminjs/express"
// import * as AdminJSMongoose from "@adminjs/mongoose"
// import { COOKIE_PASSWORD } from "./config.js"
// import {dark ,light,noSidebar} from "@adminjs/themes"
// import dotenv from "dotenv"


// dotenv.config();
// AdminJS.registerAdapter(AdminJSMongoose);

// const DEFAULT_ADMIN={
//     email:process.env.ADMIN_LOGIN_EMAIL,
//     password:process.env.ADMIN_LOGIN_PASSWORD,
// }

// const authenticate=async(email,password)=>{
//     if(email==DEFAULT_ADMIN.email && password==DEFAULT_ADMIN.password){
//         return Promise.resolve(DEFAULT_ADMIN);
//     }
//     return null;
// }

// export const buildAdminJS=async(app)=>{
//     const admin=new AdminJS({
//         resources:[{resource:user}, {resource:Bus} ,{resource:Ticket}],
//         branding:{
//             companyName:"Bus Booking",
//             withMadeWithLove:false,
//         },
//         defaultTheme:dark.id,
//         availableThemes:[dark,light,noSidebar],
//         rootPath:"/admin"
//     });

//     const mongoDBStore=ConnectMongoDBSession(Session);
//     const SessionStore=new mongoDBStore({
//         uri:process.env.MONGO_URI,
//         collection:"sessions",
//     });

//     const adminRouter=AdminJSExpress.buildAuthenticatedRouter(admin,{
//         authenticate,
//         cookieName:"adminJs",
//         cookiePassword:COOKIE_PASSWORD
//     });
//     null,
//     {
//         store:SessionStore,
//         resave:true,
//         saveUninitialized:true,
//         secret:COOKIE_PASSWORD,
//         cookie:{
//             httpsOnly:process.env.NODE_ENV==="production",
//             secure:process.env.NODE_ENV==="production",
//         },
//         name:"adminjs",
//     }
//     admin.use(admin.options.rootPath ,adminRouter)
// }