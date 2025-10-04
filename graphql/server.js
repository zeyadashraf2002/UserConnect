import express from "express";
import { graphqlHTTP } from "express-graphql";
import mongoose from "mongoose";
import { schema } from "./schema.js";
import { companyLoader, usersByCompanyLoader } from "./loaders.js";
import cors from "cors";

const app = express();
app.use(cors());
mongoose.connect("mongodb://localhost:27017/testdb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.use(
  "/graphql",
  graphqlHTTP((req) => ({
    schema,
    graphiql: true,
    context: {
      companyLoader,
      usersByCompanyLoader,
    },
  }))
);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000/graphql");
});
