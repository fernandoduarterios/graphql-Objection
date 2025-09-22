import { GraphQLResolveInfo } from 'graphql';
import { MyContext } from '../../index';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
};

export type AuthPayload = {
  __typename?: 'AuthPayload';
  token?: Maybe<Scalars['String']>;
  user?: Maybe<User>;
};

export type CredencialesSignIn = {
  correo: Scalars['String'];
  password: Scalars['String'];
};

export type CredencialesSignUp = {
  apellido: Scalars['String'];
  correo: Scalars['String'];
  nombre: Scalars['String'];
  password: Scalars['String'];
};

export type MacroProceso = {
  __typename?: 'MacroProceso';
  codigoMacro?: Maybe<Scalars['String']>;
  descripcionMacro?: Maybe<Scalars['String']>;
  idMacro: Scalars['ID'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createMacroProceso: MacroProceso;
  signIn?: Maybe<AuthPayload>;
  signUp?: Maybe<AuthPayload>;
};


export type MutationCreateMacroProcesoArgs = {
  CreadoPor?: InputMaybe<Scalars['String']>;
  codigoMacro?: InputMaybe<Scalars['String']>;
  descripcionMacro?: InputMaybe<Scalars['String']>;
};


export type MutationSignInArgs = {
  credenciales: CredencialesSignIn;
};


export type MutationSignUpArgs = {
  credenciales: CredencialesSignUp;
};

export type Query = {
  __typename?: 'Query';
  macroProcesoById: MacroProceso;
  macroProcesos: Array<MacroProceso>;
};


export type QueryMacroProcesoByIdArgs = {
  idMacro: Scalars['ID'];
};

export type User = {
  __typename?: 'User';
  apellido?: Maybe<Scalars['String']>;
  correo?: Maybe<Scalars['String']>;
  idUsuario: Scalars['ID'];
  nombre?: Maybe<Scalars['String']>;
  password?: Maybe<Scalars['String']>;
};

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = {}, TContext = {}, TArgs = {}> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;


/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  AuthPayload: ResolverTypeWrapper<AuthPayload>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']>;
  CredencialesSignIn: CredencialesSignIn;
  CredencialesSignUp: CredencialesSignUp;
  ID: ResolverTypeWrapper<Scalars['ID']>;
  MacroProceso: ResolverTypeWrapper<MacroProceso>;
  Mutation: ResolverTypeWrapper<{}>;
  Query: ResolverTypeWrapper<{}>;
  String: ResolverTypeWrapper<Scalars['String']>;
  User: ResolverTypeWrapper<User>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  AuthPayload: AuthPayload;
  Boolean: Scalars['Boolean'];
  CredencialesSignIn: CredencialesSignIn;
  CredencialesSignUp: CredencialesSignUp;
  ID: Scalars['ID'];
  MacroProceso: MacroProceso;
  Mutation: {};
  Query: {};
  String: Scalars['String'];
  User: User;
}>;

export type AuthPayloadResolvers<ContextType = MyContext, ParentType extends ResolversParentTypes['AuthPayload'] = ResolversParentTypes['AuthPayload']> = ResolversObject<{
  token?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  user?: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MacroProcesoResolvers<ContextType = MyContext, ParentType extends ResolversParentTypes['MacroProceso'] = ResolversParentTypes['MacroProceso']> = ResolversObject<{
  codigoMacro?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  descripcionMacro?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  idMacro?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type MutationResolvers<ContextType = MyContext, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = ResolversObject<{
  createMacroProceso?: Resolver<ResolversTypes['MacroProceso'], ParentType, ContextType, Partial<MutationCreateMacroProcesoArgs>>;
  signIn?: Resolver<Maybe<ResolversTypes['AuthPayload']>, ParentType, ContextType, RequireFields<MutationSignInArgs, 'credenciales'>>;
  signUp?: Resolver<Maybe<ResolversTypes['AuthPayload']>, ParentType, ContextType, RequireFields<MutationSignUpArgs, 'credenciales'>>;
}>;

export type QueryResolvers<ContextType = MyContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  macroProcesoById?: Resolver<ResolversTypes['MacroProceso'], ParentType, ContextType, RequireFields<QueryMacroProcesoByIdArgs, 'idMacro'>>;
  macroProcesos?: Resolver<Array<ResolversTypes['MacroProceso']>, ParentType, ContextType>;
}>;

export type UserResolvers<ContextType = MyContext, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = ResolversObject<{
  apellido?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  correo?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  idUsuario?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  nombre?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  password?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
}>;

export type Resolvers<ContextType = MyContext> = ResolversObject<{
  AuthPayload?: AuthPayloadResolvers<ContextType>;
  MacroProceso?: MacroProcesoResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
}>;

