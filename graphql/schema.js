import {
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLID,
  GraphQLList,
  GraphQLString,
  GraphQLInt,
  GraphQLError,
} from "graphql";
import { UserType, CompanyType } from "./types.js";
import User from "./models/userModel.js";
import Company from "./models/companyModel.js";
import { fieldsList } from "graphql-fields-list";

const RootQuery = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    user: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => await User.findById(id),
    },

    users: {
      type: new GraphQLList(UserType),
      async resolve(_, __, ___, info) {
        const fields = fieldsList(info) || [];
        const selectionsField = {};

        for (let i = 0; i < fields.length; i++) {
          if (fields[i] === "company") {
            selectionsField["companyId"] = 1;
            continue;
          }
          selectionsField[fields[i]] = 1;
        }

        const query = Object.keys(selectionsField).length
          ? User.find().select(selectionsField)
          : User.find();
        const users = await query.exec();
        return users;
      },
    },

    company: {
      type: CompanyType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => await Company.findById(id),
    },

    companies: {
      type: new GraphQLList(CompanyType),
      resolve: async () => await Company.find(),
    },
  },
});

const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    addUser: {
      type: UserType,
      args: {
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        companyId: { type: GraphQLID },
      },
      resolve: async (_, args) => {
        if (args.companyId) {
          const comp = await Company.findById(args.companyId);
          if (!comp) throw new GraphQLError("Company not found");
        }
        const user = new User(args);
        return await user.save();
      },
    },
    updateUser: {
      type: UserType,
      args: {
        id: { type: GraphQLID },
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        companyId: { type: GraphQLID },
      },
      resolve: async (_, args) => {
        if (args.companyId) {
          const comp = await Company.findById(args.companyId);
          if (!comp) throw new GraphQLError("Company not found");
        }
        return await User.findByIdAndUpdate(args.id, args, { new: true });
      },
    },
    deleteUser: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => {
        return await User.findByIdAndDelete(id);
      },
    },

    addCompany: {
      type: CompanyType,
      args: {
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
      },
      resolve: async (_, args) => {
        const company = new Company(args);
        return await company.save();
      },
    },
    updateCompany: {
      type: CompanyType,
      args: {
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
      },
      resolve: async (_, args) => {
        return await Company.findByIdAndUpdate(args.id, args, { new: true });
      },
    },
    deleteCompany: {
      type: CompanyType,
      args: { id: { type: GraphQLID } },
      resolve: async (_, { id }) => {
        return await Company.findByIdAndDelete(id);
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation,
});
