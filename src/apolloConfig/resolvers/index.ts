import { Resolvers } from "../../generated/graphql";
import Mutation from "./mutation"
import Query from "./query"

 const resolvers:Resolvers = {Query:{...Query}, Mutation:{...Mutation}}

 export default resolvers