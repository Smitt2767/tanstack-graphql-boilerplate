import type { RequestOptions } from 'graphql-request'

import { GraphQLClient } from 'graphql-request'
import gql from 'graphql-tag'

export type Maybe<T> = T | null
export type InputMaybe<T> = Maybe<T>
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K]
}
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>
}
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>
}
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never }
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never
    }
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders']
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string }
  String: { input: string; output: string }
  Boolean: { input: boolean; output: boolean }
  Int: { input: number; output: number }
  Float: { input: number; output: number }
  Date: { input: any; output: any }
  DateTime: { input: any; output: any }
  JSON: { input: any; output: any }
}

export type CastAndCrew = {
  adult?: Maybe<Scalars['Boolean']['output']>
  alsoKnownAs?: Maybe<Scalars['String']['output']>
  biography?: Maybe<Scalars['String']['output']>
  birthday?: Maybe<Scalars['DateTime']['output']>
  character?: Maybe<Scalars['String']['output']>
  characterAdult?: Maybe<Scalars['Boolean']['output']>
  characterGender?: Maybe<Scalars['String']['output']>
  createdAt?: Maybe<Scalars['DateTime']['output']>
  creditType?: Maybe<Scalars['String']['output']>
  deathday?: Maybe<Scalars['DateTime']['output']>
  deletedAt?: Maybe<Scalars['DateTime']['output']>
  department?: Maybe<Scalars['String']['output']>
  gender?: Maybe<Scalars['String']['output']>
  homePage?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  job?: Maybe<Scalars['String']['output']>
  knownForDepartment?: Maybe<Scalars['String']['output']>
  name?: Maybe<Scalars['String']['output']>
  order?: Maybe<Scalars['Int']['output']>
  placeOfBirth?: Maybe<Scalars['String']['output']>
  popularity?: Maybe<Scalars['Float']['output']>
  profilePath?: Maybe<Scalars['String']['output']>
  tmdbId?: Maybe<Scalars['ID']['output']>
  updatedAt?: Maybe<Scalars['DateTime']['output']>
}

export enum CharacterGender {
  Female = 'FEMALE',
  Male = 'MALE',
  Other = 'OTHER',
}

export type CommonMessageResponse = {
  message?: Maybe<Scalars['String']['output']>
}

export type CountriesFilter = {
  limit?: InputMaybe<Scalars['Int']['input']>
  searchTerm?: InputMaybe<Scalars['String']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
}

export type CountriesResponse = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Country>>>
}

export type Country = {
  countryCode?: Maybe<Scalars['String']['output']>
  englishName?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
}

export type CreateCollectionResponse = {
  collection?: Maybe<CollectionData>
  message: Scalars['String']['output']
}

export type CreateEpisodeInput = {
  episodes?: InputMaybe<Array<InputMaybe<EpisodeInput>>>
}

export type CreatePersonResponse = {
  data?: Maybe<Person>
  message?: Maybe<Scalars['String']['output']>
}

export type CreateSeasonInput = {
  seasons?: InputMaybe<Array<InputMaybe<SeasonInput>>>
}

export type CreateTvEpisodeResponse = {
  data?: Maybe<Array<Maybe<Episode>>>
  message?: Maybe<Scalars['String']['output']>
}

export type CreateTvResponse = {
  data?: Maybe<Tv>
  message?: Maybe<Scalars['String']['output']>
}

export type CreateTvSeasonResponse = {
  data?: Maybe<Array<Maybe<Season>>>
  message?: Maybe<Scalars['String']['output']>
}

export type CreateUpdateGenreResponse = {
  genre?: Maybe<GenreData>
  message?: Maybe<Scalars['String']['output']>
}

export type CreditInput = {
  character?: InputMaybe<Scalars['String']['input']>
  characterAdult?: InputMaybe<Scalars['Boolean']['input']>
  characterGender?: InputMaybe<CharacterGender>
  creditType?: InputMaybe<MovieCreditType>
  department?: InputMaybe<Scalars['String']['input']>
  id?: InputMaybe<Scalars['ID']['input']>
  job?: InputMaybe<Scalars['String']['input']>
  person: CreditPersonInput
}

export type CreditPersonInput = {
  adult?: InputMaybe<Scalars['Boolean']['input']>
  alsoKnownAs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>
  biography?: InputMaybe<Scalars['String']['input']>
  birthday?: InputMaybe<Scalars['DateTime']['input']>
  deathday?: InputMaybe<Scalars['String']['input']>
  gender?: InputMaybe<Scalars['Int']['input']>
  homePage?: InputMaybe<Scalars['String']['input']>
  id?: InputMaybe<Scalars['ID']['input']>
  knownForDepartment?: InputMaybe<Scalars['String']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  placeOfBirth?: InputMaybe<Scalars['String']['input']>
  popularity?: InputMaybe<Scalars['Float']['input']>
  profilePath?: InputMaybe<Scalars['String']['input']>
  tmdbId?: InputMaybe<Scalars['String']['input']>
}

export enum CreditType {
  Cast = 'CAST',
  Crew = 'CREW',
  GuestStar = 'GUEST_STAR',
}

export type Credits = {
  character?: Maybe<Scalars['String']['output']>
  characterAdult?: Maybe<Scalars['Boolean']['output']>
  characterGender?: Maybe<CharacterGender>
  creditType?: Maybe<CreditType>
  department?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  job?: Maybe<Scalars['String']['output']>
  mediaId?: Maybe<Scalars['String']['output']>
  mediaType?: Maybe<MediaType>
  order?: Maybe<Scalars['Int']['output']>
  person?: Maybe<Person>
  tmdbId?: Maybe<Scalars['String']['output']>
}

export type Data = {
  backdropData?: Maybe<Scalars['String']['output']>
  collections?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  companies?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  countries?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  credits?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  genres?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  languages?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  movie?: Maybe<Movie>
  posterData?: Maybe<Scalars['String']['output']>
}

export type DataToUpdate = {
  description?: InputMaybe<Scalars['String']['input']>
  headquarters?: InputMaybe<Scalars['String']['input']>
  homepage?: InputMaybe<Scalars['String']['input']>
  logoPath?: InputMaybe<Scalars['String']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  originCountry?: InputMaybe<Scalars['String']['input']>
  parentCompany?: InputMaybe<Scalars['String']['input']>
}

export type DeleteEpisodeResponse = {
  data?: Maybe<Tv>
  message?: Maybe<Scalars['String']['output']>
}

export type DeleteSeasonResponse = {
  data?: Maybe<Tv>
  message?: Maybe<Scalars['String']['output']>
}

export type DeleteTvResponse = {
  data?: Maybe<Tv>
  message?: Maybe<Scalars['String']['output']>
}

export type EmailPasswordForgotPasswordData = {
  email: Scalars['String']['input']
}

export type EmailPasswordForgotPasswordResponse = {
  data?: Maybe<EmailPasswordForgotPasswordResponseData>
  message?: Maybe<Scalars['String']['output']>
}

export type EmailPasswordForgotPasswordResponseData = {
  token?: Maybe<Scalars['String']['output']>
}

export type EmailPasswordLogInData = {
  email: Scalars['String']['input']
  password: Scalars['String']['input']
}

export type EmailPasswordLogInResponse = {
  data?: Maybe<EmailPasswordLogInResponseData>
  message?: Maybe<Scalars['String']['output']>
}

export type EmailPasswordLogInResponseData = {
  refreshToken?: Maybe<Scalars['String']['output']>
  token?: Maybe<Scalars['String']['output']>
  user?: Maybe<User>
}

export type EmailPasswordResetPasswordData = {
  newPassword: Scalars['String']['input']
  token: Scalars['String']['input']
}

export type EmailPasswordSignUpData = {
  email: Scalars['String']['input']
  firstName?: InputMaybe<Scalars['String']['input']>
  lastName?: InputMaybe<Scalars['String']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  password: Scalars['String']['input']
}

export type EmailPasswordSignUpResponse = {
  message?: Maybe<Scalars['String']['output']>
}

export type EmailPasswordVerifyResetTokenData = {
  token: Scalars['String']['input']
}

export type EmailPasswordVerifyResetTokenResponse = {
  data?: Maybe<EmailPasswordVerifyResetTokenResponseData>
  message?: Maybe<Scalars['String']['output']>
}

export type EmailPasswordVerifyResetTokenResponseData = {
  isValidToken?: Maybe<Scalars['Boolean']['output']>
}

export type Episode = {
  airDate?: Maybe<Scalars['DateTime']['output']>
  episodeNumber?: Maybe<Scalars['Int']['output']>
  id?: Maybe<Scalars['ID']['output']>
  name?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  productionCode?: Maybe<Scalars['String']['output']>
  seasonId?: Maybe<Scalars['Int']['output']>
  stillPath?: Maybe<Scalars['String']['output']>
  tmdbId?: Maybe<Scalars['ID']['output']>
  tvId?: Maybe<Scalars['ID']['output']>
  voteAverage?: Maybe<Scalars['String']['output']>
  voteCount?: Maybe<Scalars['Int']['output']>
}

export type EpisodeInput = {
  airDate?: InputMaybe<Scalars['DateTime']['input']>
  credits?: InputMaybe<Array<InputMaybe<CreditInput>>>
  episodeId?: InputMaybe<Scalars['ID']['input']>
  episodeNumber?: InputMaybe<Scalars['Int']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  overview?: InputMaybe<Scalars['String']['input']>
  productionCode?: InputMaybe<Scalars['String']['input']>
  stillPath?: InputMaybe<Scalars['String']['input']>
  tmdbId?: InputMaybe<Scalars['ID']['input']>
  voteAverage?: InputMaybe<Scalars['String']['input']>
  voteCount?: InputMaybe<Scalars['Int']['input']>
}

export type Favorite = {
  accountId?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  movie?: Maybe<Movie>
  reference?: Maybe<Reference>
  referenceId?: Maybe<Scalars['String']['output']>
  tv?: Maybe<Tv>
}

export enum GenderType {
  Female = 'FEMALE',
  Male = 'MALE',
  Other = 'OTHER',
}

export type Genre = {
  id?: Maybe<Scalars['ID']['output']>
  name?: Maybe<Scalars['String']['output']>
}

export type GenreInput = {
  id?: InputMaybe<Scalars['ID']['input']>
  name?: InputMaybe<Scalars['String']['input']>
}

export type GetCollectionResponse = {
  backdropPath?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  name?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  parts?: Maybe<Array<Maybe<MovieData>>>
  posterPath?: Maybe<Scalars['String']['output']>
  tmdbId?: Maybe<Scalars['Int']['output']>
}

export enum ImageType {
  Backdrops = 'BACKDROPS',
  Poster = 'POSTER',
  Profiles = 'PROFILES',
}

export type Images = {
  aspectRatio: Scalars['Float']['output']
  collectionId: Scalars['ID']['output']
  filePath: Scalars['String']['output']
  height: Scalars['Int']['output']
  id: Scalars['ID']['output']
  imageType?: Maybe<ImageType>
  languageCode: Scalars['String']['output']
  mediaId: Scalars['ID']['output']
  mediaType: MediaType
  personId: Scalars['ID']['output']
  voteAverage: Scalars['Float']['output']
  voteCount: Scalars['Int']['output']
  width: Scalars['Int']['output']
}

export type Language = {
  englishName?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  languageCode?: Maybe<Scalars['String']['output']>
}

export type LanguagesFilter = {
  limit?: InputMaybe<Scalars['Int']['input']>
  searchTerm?: InputMaybe<Scalars['String']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
}

export type LanguagesResponse = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Language>>>
}

export type ListCreditMovieFilter = {
  limit?: InputMaybe<Scalars['Int']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
  sortBy?: InputMaybe<Scalars['String']['input']>
}

export type ListMoviesFilter = {
  category?: InputMaybe<MoviesCategory>
  limit?: InputMaybe<Scalars['Int']['input']>
  searchTerm?: InputMaybe<Scalars['String']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
}

export type ListMoviesSort = {
  field?: InputMaybe<ListMoviesSortFields>
  order?: InputMaybe<SortOrder>
}

export enum ListMoviesSortFields {
  CreatedAt = 'createdAt',
  Popularity = 'popularity',
  ReleaseDate = 'releaseDate',
  UpdatedAt = 'updatedAt',
  VoteAverage = 'voteAverage',
}

export type ListPersonsFilter = {
  category?: InputMaybe<PersonCategory>
  limit?: InputMaybe<Scalars['Int']['input']>
  searchTerm?: InputMaybe<Scalars['String']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
}

export type ListPersonsSort = {
  field?: InputMaybe<ListPersonsSortFields>
  order?: InputMaybe<SortOrder>
}

export enum ListPersonsSortFields {
  CreatedAt = 'createdAt',
  Name = 'name',
  UpdatedAt = 'updatedAt',
}

export type ListProductionCompanyResponse = {
  count: Scalars['Int']['output']
  data?: Maybe<Array<ProductionCompany>>
  message: Scalars['String']['output']
}

export type ListTvsFilter = {
  category?: InputMaybe<TvSeriesCategory>
  limit?: InputMaybe<Scalars['Int']['input']>
  searchTerm?: InputMaybe<Scalars['String']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
}

export type ListTvsSort = {
  field?: InputMaybe<ListTvsSortFields>
  order?: InputMaybe<SortOrder>
}

export enum ListTvsSortFields {
  CreatedAt = 'createdAt',
  Name = 'name',
  UpdatedAt = 'updatedAt',
}

export enum MediaType {
  Episode = 'EPISODE',
  Movie = 'MOVIE',
  Season = 'SEASON',
  Tv = 'TV',
}

export type Movie = {
  adult?: Maybe<Scalars['Boolean']['output']>
  budget?: Maybe<Scalars['Int']['output']>
  castAndCrew?: Maybe<Array<Maybe<CastAndCrew>>>
  countries?: Maybe<Array<Maybe<Country>>>
  createdAt?: Maybe<Scalars['DateTime']['output']>
  genres?: Maybe<Array<Maybe<Genre>>>
  homePage?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  imageUrl?: Maybe<Scalars['String']['output']>
  languages?: Maybe<Array<Maybe<Language>>>
  movieCollection?: Maybe<Array<Maybe<CollectionData>>>
  movieImages?: Maybe<Array<Maybe<Images>>>
  movieVideo?: Maybe<Array<Maybe<Video>>>
  originalLanguage?: Maybe<Scalars['String']['output']>
  originalTitle?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  popularity?: Maybe<Scalars['Float']['output']>
  releaseDate?: Maybe<Scalars['Date']['output']>
  revenue?: Maybe<Scalars['Int']['output']>
  runtime?: Maybe<Scalars['Int']['output']>
  status?: Maybe<Scalars['String']['output']>
  streamingOn?: Maybe<Scalars['String']['output']>
  tagline?: Maybe<Scalars['String']['output']>
  title?: Maybe<Scalars['String']['output']>
  video?: Maybe<Scalars['Boolean']['output']>
  voteAverage?: Maybe<Scalars['Float']['output']>
  voteCount?: Maybe<Scalars['Int']['output']>
}

export enum MovieCreditType {
  Cast = 'CAST',
  Crew = 'CREW',
}

export type MovieInput = {
  adult: Scalars['Boolean']['input']
  budget: Scalars['Int']['input']
  collections?: InputMaybe<Array<InputMaybe<CollectionInputData>>>
  companies?: InputMaybe<Array<InputMaybe<ProductionCompanyInput>>>
  countryIds?: InputMaybe<Array<Scalars['String']['input']>>
  credits?: InputMaybe<Array<InputMaybe<CreditInput>>>
  genres?: InputMaybe<Array<InputMaybe<GenreInput>>>
  languageIds?: InputMaybe<Array<Scalars['String']['input']>>
  originalLanguage: Scalars['String']['input']
  originalTitle: Scalars['String']['input']
  overview: Scalars['String']['input']
  releaseDate: Scalars['Date']['input']
  revenue: Scalars['Int']['input']
  runtime: Scalars['Int']['input']
  status: Scalars['String']['input']
  tagline: Scalars['String']['input']
  title: Scalars['String']['input']
}

export type MovieRatingInput = {
  rate?: InputMaybe<Scalars['Float']['input']>
  reference?: InputMaybe<Reference>
  referenceId?: InputMaybe<Scalars['String']['input']>
}

export type MovieResponse = {
  data?: Maybe<Movie>
  message?: Maybe<Scalars['String']['output']>
}

export type MovieSuccessResponse = {
  data?: Maybe<Data>
  message?: Maybe<Scalars['String']['output']>
}

export type MovieSuccessResponseList = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Movie>>>
  message?: Maybe<Scalars['String']['output']>
}

export enum MoviesCategory {
  Latest = 'LATEST',
  PlayingInTheaters = 'PLAYING_IN_THEATERS',
  Popular = 'POPULAR',
  TopRated = 'TOP_RATED',
  Upcoming = 'UPCOMING',
}

export type MoviesFilter = {
  category?: InputMaybe<MoviesCategory>
  limit?: InputMaybe<Scalars['Int']['input']>
  searchTerm?: InputMaybe<Scalars['String']['input']>
  skip?: InputMaybe<Scalars['Int']['input']>
}

export type MoviesResponseList = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Movie>>>
  message?: Maybe<Scalars['String']['output']>
}

export type MoviesSignedPutUrlDataInput = {
  fileName: Scalars['String']['input']
  movieId?: InputMaybe<Scalars['String']['input']>
}

export type Mutation = {
  createCollection?: Maybe<CreateCollectionResponse>
  createEpisode?: Maybe<CreateTvEpisodeResponse>
  createFavoriteMovie: FavoriteMovieResponse
  createGenre?: Maybe<CreateUpdateGenreResponse>
  createMovie?: Maybe<MovieSuccessResponse>
  createMovieRating: MovieRatingResponse
  createPerson?: Maybe<CreatePersonResponse>
  createProductionCompany?: Maybe<ProductionCompanyResponse>
  createTvSeason?: Maybe<CreateTvSeasonResponse>
  createTvSeries?: Maybe<CreateTvResponse>
  createWatchListMovie: WatchListMovieResponse
  deleteCollection?: Maybe<UpdateDeleteCollectionResponse>
  deleteEpisode?: Maybe<DeleteEpisodeResponse>
  deleteFavoriteMovie: DeleteFavoriteMovieResponse
  deleteGenre?: Maybe<CreateUpdateGenreResponse>
  deleteMovie?: Maybe<MovieSuccessResponse>
  deleteMovieRating: DeleteMovieRatingResponse
  deletePerson?: Maybe<DeletePersonResponse>
  deleteProductionCompany?: Maybe<ProductionCompanyResponse>
  deleteTvSeason?: Maybe<DeleteSeasonResponse>
  deleteTvSeries?: Maybe<DeleteTvResponse>
  deleteWatchListMovie: DeleteWatchListMovieResponse
  emailPasswordForgotPassword?: Maybe<EmailPasswordForgotPasswordResponse>
  emailPasswordLogIn?: Maybe<EmailPasswordLogInResponse>
  emailPasswordResetPassword?: Maybe<CommonMessageResponse>
  emailPasswordSignUp?: Maybe<EmailPasswordSignUpResponse>
  emailPasswordVerifyResetToken?: Maybe<EmailPasswordVerifyResetTokenResponse>
  /** FIREBASE AUTH */
  forgetPassword?: Maybe<UpdateAccountResponse>
  logout?: Maybe<CommonMessageResponse>
  /** CUSTOM AUTH */
  sendLoginOtp?: Maybe<SendLoginOtpResponse>
  updateCollection?: Maybe<UpdateDeleteCollectionResponse>
  updateCurrentUser?: Maybe<UpdateCurrentUserResponse>
  updateEpisode?: Maybe<UpdateTvEpisodeResponse>
  updateGenre?: Maybe<CreateUpdateGenreResponse>
  updateMovie?: Maybe<MovieSuccessResponse>
  updatePassword?: Maybe<UpdateAccountResponse>
  updatePerson?: Maybe<CreatePersonResponse>
  updateProductionCompany?: Maybe<ProductionCompanyResponse>
  updateTvSeason?: Maybe<UpdateTvSeasonResponse>
  updateTvSeries?: Maybe<CreateTvResponse>
  verifyLoginOtp?: Maybe<VerifyLoginOtpResponse>
}

export type MutationCreateCollectionArgs = {
  data: CollectionInputData
}

export type MutationCreateEpisodeArgs = {
  data: CreateEpisodeInput
  seasonId: Scalars['ID']['input']
}

export type MutationCreateFavoriteMovieArgs = {
  data: FavoriteMovieInput
}

export type MutationCreateGenreArgs = {
  name: Scalars['String']['input']
}

export type MutationCreateMovieArgs = {
  data?: InputMaybe<MovieInput>
}

export type MutationCreateMovieRatingArgs = {
  data: MovieRatingInput
}

export type MutationCreatePersonArgs = {
  data: PersonInput
}

export type MutationCreateProductionCompanyArgs = {
  data: ProductionCompanyInput
}

export type MutationCreateTvSeasonArgs = {
  data: CreateSeasonInput
  tvId: Scalars['ID']['input']
}

export type MutationCreateTvSeriesArgs = {
  data: TvInput
}

export type MutationCreateWatchListMovieArgs = {
  data: WatchListMovieInput
}

export type MutationDeleteCollectionArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteEpisodeArgs = {
  episodeId: Scalars['ID']['input']
}

export type MutationDeleteFavoriteMovieArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteGenreArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteMovieArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteMovieRatingArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeletePersonArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteProductionCompanyArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteTvSeasonArgs = {
  seasonId: Scalars['ID']['input']
}

export type MutationDeleteTvSeriesArgs = {
  id: Scalars['ID']['input']
}

export type MutationDeleteWatchListMovieArgs = {
  id: Scalars['ID']['input']
}

export type MutationEmailPasswordForgotPasswordArgs = {
  data: EmailPasswordForgotPasswordData
}

export type MutationEmailPasswordLogInArgs = {
  data: EmailPasswordLogInData
}

export type MutationEmailPasswordResetPasswordArgs = {
  data: EmailPasswordResetPasswordData
}

export type MutationEmailPasswordSignUpArgs = {
  data: EmailPasswordSignUpData
}

export type MutationEmailPasswordVerifyResetTokenArgs = {
  data: EmailPasswordVerifyResetTokenData
}

export type MutationForgetPasswordArgs = {
  email: Scalars['String']['input']
}

export type MutationSendLoginOtpArgs = {
  email: Scalars['String']['input']
}

export type MutationUpdateCollectionArgs = {
  data?: InputMaybe<CollectionDataToUpdate>
  id: Scalars['ID']['input']
}

export type MutationUpdateCurrentUserArgs = {
  data: UpdateCurrentUserInput
}

export type MutationUpdateEpisodeArgs = {
  data: UpdteEpisodeInput
  episodeId: Scalars['ID']['input']
}

export type MutationUpdateGenreArgs = {
  id: Scalars['ID']['input']
  name?: InputMaybe<Scalars['String']['input']>
}

export type MutationUpdateMovieArgs = {
  data?: InputMaybe<UpdateMovieInput>
  id: Scalars['ID']['input']
}

export type MutationUpdatePersonArgs = {
  data: UpdatePersonInput
  id: Scalars['ID']['input']
}

export type MutationUpdateProductionCompanyArgs = {
  data: DataToUpdate
  id: Scalars['ID']['input']
}

export type MutationUpdateTvSeasonArgs = {
  data: UpdteSeasonInput
  seasonId: Scalars['ID']['input']
}

export type MutationUpdateTvSeriesArgs = {
  data: TvUpdateInput
  id: Scalars['ID']['input']
}

export type MutationVerifyLoginOtpArgs = {
  data: VerifyLoginOtpInput
}

export type Person = {
  adult?: Maybe<Scalars['Boolean']['output']>
  alsoKnownAs?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  biography?: Maybe<Scalars['String']['output']>
  birthday?: Maybe<Scalars['DateTime']['output']>
  deathday?: Maybe<Scalars['DateTime']['output']>
  gender?: Maybe<GenderType>
  homePage?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  knownForDepartment?: Maybe<Scalars['String']['output']>
  name?: Maybe<Scalars['String']['output']>
  placeOfBirth?: Maybe<Scalars['String']['output']>
  popularity?: Maybe<Scalars['Float']['output']>
  profilePath?: Maybe<Scalars['String']['output']>
  tmdbId?: Maybe<Scalars['String']['output']>
}

export enum PersonCategory {
  Trending = 'TRENDING',
  WhatsPopular = 'WHATS_POPULAR',
}

export type PersonInput = {
  adult?: InputMaybe<Scalars['Boolean']['input']>
  alsoKnownAs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>
  biography?: InputMaybe<Scalars['String']['input']>
  birthday?: InputMaybe<Scalars['DateTime']['input']>
  deathday?: InputMaybe<Scalars['DateTime']['input']>
  gender?: InputMaybe<GenderType>
  homePage?: InputMaybe<Scalars['String']['input']>
  knownForDepartment?: InputMaybe<Scalars['String']['input']>
  name: Scalars['String']['input']
  placeOfBirth?: InputMaybe<Scalars['String']['input']>
  popularity?: InputMaybe<Scalars['Float']['input']>
  profilePath?: InputMaybe<Scalars['String']['input']>
  tmdbId?: InputMaybe<Scalars['String']['input']>
}

export type PersonResponse = {
  data?: Maybe<Person>
  message?: Maybe<Scalars['String']['output']>
}

export type PersonsResponseList = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Person>>>
  message?: Maybe<Scalars['String']['output']>
}

export type ProductionCompany = {
  description?: Maybe<Scalars['String']['output']>
  headquarters?: Maybe<Scalars['String']['output']>
  homepage?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  logoPath?: Maybe<Scalars['String']['output']>
  name?: Maybe<Scalars['String']['output']>
  originCountry?: Maybe<Scalars['String']['output']>
  parentCompany?: Maybe<Scalars['String']['output']>
}

export type ProductionCompanyInput = {
  description: Scalars['String']['input']
  headquarters: Scalars['String']['input']
  homepage: Scalars['String']['input']
  id?: InputMaybe<Scalars['ID']['input']>
  logoPath: Scalars['String']['input']
  name: Scalars['String']['input']
  originCountry: Scalars['String']['input']
  parentCompany: Scalars['String']['input']
}

export type ProductionCompanyResponse = {
  data: ProductionCompany
  message: Scalars['String']['output']
}

export type Query = {
  countries?: Maybe<CountriesResponse>
  getCollection?: Maybe<GetCollectionResponse>
  getCurrentUser?: Maybe<User>
  getFavoriteMovies?: Maybe<Array<Maybe<Favorite>>>
  getFavoriteTv?: Maybe<Array<Maybe<Favorite>>>
  getMovieRatings?: Maybe<Array<Maybe<Rating>>>
  getMoviesSignedPutUrl: SignedUrlType
  getTvRatings?: Maybe<Array<Maybe<Rating>>>
  getWatchListMovies?: Maybe<Array<Maybe<WatchList>>>
  getWatchListTv?: Maybe<Array<Maybe<WatchList>>>
  languages?: Maybe<LanguagesResponse>
  listGenre?: Maybe<Array<Maybe<GenreData>>>
  listMovieCredits: GetCastCrewResponse
  listMovies?: Maybe<MovieSuccessResponseList>
  listPersonMovieCredits?: Maybe<GetPersonMovieResponse>
  listPersons?: Maybe<PersonsResponseList>
  listProductionCompanies?: Maybe<ListProductionCompanyResponse>
  listRecommended?: Maybe<RecommandedResponse>
  listTvCredits: GetCastCrewResponse
  listTvs?: Maybe<TvsResponseList>
  movie?: Maybe<MovieResponse>
  movies?: Maybe<MoviesResponseList>
  person?: Maybe<PersonResponse>
  /** CUSTOM AUTH */
  refreshToken?: Maybe<RefreshTokenRes>
  seasons?: Maybe<Tv>
  tvSeasonDetails?: Maybe<Season>
  tvSeriesDetails?: Maybe<Tv>
  /** FIREBASE AUTH */
  verifyAccount?: Maybe<VerifyAccountResponse>
}

export type QueryCountriesArgs = {
  filter?: InputMaybe<CountriesFilter>
}

export type QueryGetCollectionArgs = {
  id: Scalars['ID']['input']
}

export type QueryGetMoviesSignedPutUrlArgs = {
  data: MoviesSignedPutUrlDataInput
}

export type QueryLanguagesArgs = {
  filter?: InputMaybe<LanguagesFilter>
}

export type QueryListMovieCreditsArgs = {
  filter?: InputMaybe<ListCreditMovieFilter>
  id: Scalars['ID']['input']
}

export type QueryListMoviesArgs = {
  filter?: InputMaybe<ListMoviesFilter>
  sort?: InputMaybe<ListMoviesSort>
}

export type QueryListPersonMovieCreditsArgs = {
  filter?: InputMaybe<ListCreditMovieFilter>
  id: Scalars['ID']['input']
}

export type QueryListPersonsArgs = {
  filter: ListPersonsFilter
  sort: ListPersonsSort
}

export type QueryListRecommendedArgs = {
  category?: InputMaybe<RecommendedCategry>
}

export type QueryListTvCreditsArgs = {
  id: Scalars['ID']['input']
}

export type QueryListTvsArgs = {
  filter: ListTvsFilter
  sort: ListTvsSort
}

export type QueryMovieArgs = {
  id: Scalars['ID']['input']
}

export type QueryMoviesArgs = {
  filter: MoviesFilter
  sort: ListMoviesSort
}

export type QueryPersonArgs = {
  id: Scalars['ID']['input']
}

export type QueryRefreshTokenArgs = {
  data: RefreshTokenInput
}

export type QuerySeasonsArgs = {
  id: Scalars['ID']['input']
}

export type QueryTvSeasonDetailsArgs = {
  id: Scalars['ID']['input']
  seasonNumber?: InputMaybe<Scalars['Int']['input']>
}

export type QueryTvSeriesDetailsArgs = {
  id: Scalars['ID']['input']
}

export type Rating = {
  accountId?: Maybe<Scalars['String']['output']>
  movie?: Maybe<Movie>
  rate?: Maybe<Scalars['Float']['output']>
  reference?: Maybe<Reference>
  referenceId?: Maybe<Scalars['String']['output']>
  tv?: Maybe<Tv>
}

export type RecommandedResponse = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Scalars['JSON']['output']>
}

export enum RecommendedCategry {
  Movie = 'MOVIE',
  Tv = 'TV',
}

export enum Reference {
  Movie = 'MOVIE',
  Tv = 'TV',
}

export type RefreshTokenInput = {
  refreshToken: Scalars['String']['input']
}

export type RefreshTokenRes = {
  token?: Maybe<Scalars['String']['output']>
  user?: Maybe<User>
}

export type Season = {
  airDate?: Maybe<Scalars['DateTime']['output']>
  id?: Maybe<Scalars['ID']['output']>
  name?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  seasonEpisode?: Maybe<Array<Maybe<Episode>>>
  seasonNumber?: Maybe<Scalars['Int']['output']>
  tmdbId?: Maybe<Scalars['ID']['output']>
  tvId?: Maybe<Scalars['ID']['output']>
}

export type SeasonInput = {
  airDate?: InputMaybe<Scalars['DateTime']['input']>
  credits?: InputMaybe<Array<InputMaybe<CreditInput>>>
  name?: InputMaybe<Scalars['String']['input']>
  overview?: InputMaybe<Scalars['String']['input']>
  seasonEpisodes?: InputMaybe<Array<InputMaybe<EpisodeInput>>>
  seasonId?: InputMaybe<Scalars['ID']['input']>
  seasonNumber?: InputMaybe<Scalars['Int']['input']>
  tmdbId?: InputMaybe<Scalars['ID']['input']>
}

export type SendLoginOtpResponse = {
  data?: Maybe<SendLoginOtpResponseData>
  message?: Maybe<Scalars['String']['output']>
}

export type SendLoginOtpResponseData = {
  otp?: Maybe<Scalars['Int']['output']>
}

export type SignedUrlType = {
  key?: Maybe<Scalars['String']['output']>
  signedUrl?: Maybe<Scalars['String']['output']>
}

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC',
}

export type Tv = {
  castAndCrew?: Maybe<Array<Maybe<CastAndCrew>>>
  createdAt?: Maybe<Scalars['DateTime']['output']>
  episodeRunTime?: Maybe<Scalars['Float']['output']>
  firstAirDate?: Maybe<Scalars['DateTime']['output']>
  genres?: Maybe<Array<Maybe<Genre>>>
  id?: Maybe<Scalars['ID']['output']>
  inProduction?: Maybe<Scalars['Boolean']['output']>
  languages?: Maybe<Array<Maybe<Language>>>
  lastAirDate?: Maybe<Scalars['DateTime']['output']>
  name?: Maybe<Scalars['String']['output']>
  numberOfEpisodes?: Maybe<Scalars['Int']['output']>
  numberOfSeasons?: Maybe<Scalars['Int']['output']>
  originCountry?: Maybe<Array<Maybe<Scalars['String']['output']>>>
  originalName?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  popularity?: Maybe<Scalars['Float']['output']>
  seasonCount?: Maybe<Scalars['Int']['output']>
  status?: Maybe<Scalars['String']['output']>
  tagline?: Maybe<Scalars['String']['output']>
  tmdbId?: Maybe<Scalars['ID']['output']>
  tvSeason?: Maybe<Array<Maybe<Season>>>
  type?: Maybe<Scalars['String']['output']>
  voteAverage?: Maybe<Scalars['Float']['output']>
  voteCount?: Maybe<Scalars['Int']['output']>
}

export type TvInput = {
  companies?: InputMaybe<Array<InputMaybe<ProductionCompanyInput>>>
  countryIds?: InputMaybe<Array<Scalars['String']['input']>>
  createdAt?: InputMaybe<Scalars['DateTime']['input']>
  credits?: InputMaybe<Array<InputMaybe<CreditInput>>>
  episodeRunTime: Scalars['Float']['input']
  firstAirDate: Scalars['DateTime']['input']
  genres?: InputMaybe<Array<InputMaybe<GenreInput>>>
  inProduction: Scalars['Boolean']['input']
  languageIds?: InputMaybe<Array<Scalars['String']['input']>>
  lastAirDate: Scalars['DateTime']['input']
  name: Scalars['String']['input']
  numberOfEpisodes: Scalars['Int']['input']
  numberOfSeasons: Scalars['Int']['input']
  originCountry: Array<InputMaybe<Scalars['String']['input']>>
  originalName: Scalars['String']['input']
  overview?: InputMaybe<Scalars['String']['input']>
  popularity?: InputMaybe<Scalars['Float']['input']>
  seasons?: InputMaybe<Array<InputMaybe<SeasonInput>>>
  status?: InputMaybe<Scalars['String']['input']>
  tagline?: InputMaybe<Scalars['String']['input']>
  tmdbId?: InputMaybe<Scalars['ID']['input']>
  type?: InputMaybe<Scalars['String']['input']>
  voteAverage?: InputMaybe<Scalars['Float']['input']>
  voteCount?: InputMaybe<Scalars['Int']['input']>
}

export enum TvSeriesCategory {
  AiringToday = 'AIRING_TODAY',
  TopRated = 'TOP_RATED',
  Trending = 'TRENDING',
  WhatsPopular = 'WHATS_POPULAR',
}

export type TvUpdateInput = {
  companies?: InputMaybe<Array<InputMaybe<ProductionCompanyInput>>>
  countryIds?: InputMaybe<Array<Scalars['String']['input']>>
  createdAt?: InputMaybe<Scalars['DateTime']['input']>
  credits?: InputMaybe<Array<InputMaybe<CreditInput>>>
  episodeRunTime?: InputMaybe<Scalars['Float']['input']>
  firstAirDate?: InputMaybe<Scalars['DateTime']['input']>
  genres?: InputMaybe<Array<InputMaybe<GenreInput>>>
  inProduction?: InputMaybe<Scalars['Boolean']['input']>
  languageIds?: InputMaybe<Array<Scalars['String']['input']>>
  lastAirDate?: InputMaybe<Scalars['DateTime']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  numberOfEpisodes?: InputMaybe<Scalars['Int']['input']>
  numberOfSeasons?: InputMaybe<Scalars['Int']['input']>
  originCountry?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>
  originalName: Scalars['String']['input']
  overview?: InputMaybe<Scalars['String']['input']>
  popularity?: InputMaybe<Scalars['Float']['input']>
  seasons?: InputMaybe<Array<InputMaybe<SeasonInput>>>
  status?: InputMaybe<Scalars['String']['input']>
  tagline?: InputMaybe<Scalars['String']['input']>
  type?: InputMaybe<Scalars['String']['input']>
  voteAverage?: InputMaybe<Scalars['Float']['input']>
  voteCount?: InputMaybe<Scalars['Int']['input']>
}

export type TvsResponseList = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Tv>>>
  message?: Maybe<Scalars['String']['output']>
}

export type UpdateAccountResponse = {
  link?: Maybe<Scalars['String']['output']>
  message?: Maybe<Scalars['String']['output']>
}

export type UpdateCurrentUserInput = {
  email?: InputMaybe<Scalars['String']['input']>
  firstName?: InputMaybe<Scalars['String']['input']>
  lastName?: InputMaybe<Scalars['String']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  profileImage?: InputMaybe<Scalars['String']['input']>
}

export type UpdateCurrentUserResponse = {
  data?: Maybe<User>
  message?: Maybe<Scalars['String']['output']>
}

export type UpdateDeleteCollectionResponse = {
  message: Scalars['String']['output']
}

export type UpdateMovieInput = {
  adult: Scalars['Boolean']['input']
  budget: Scalars['Int']['input']
  collections?: InputMaybe<Array<InputMaybe<CollectionInputData>>>
  companies?: InputMaybe<Array<InputMaybe<ProductionCompanyInput>>>
  countryIds?: InputMaybe<Array<Scalars['String']['input']>>
  credits?: InputMaybe<Array<InputMaybe<CreditInput>>>
  genres?: InputMaybe<Array<InputMaybe<GenreInput>>>
  imageUrl?: InputMaybe<Scalars['String']['input']>
  languageIds?: InputMaybe<Array<Scalars['String']['input']>>
  originalLanguage: Scalars['String']['input']
  originalTitle: Scalars['String']['input']
  overview: Scalars['String']['input']
  releaseDate: Scalars['Date']['input']
  revenue: Scalars['Int']['input']
  runtime: Scalars['Int']['input']
  status: Scalars['String']['input']
  tagline: Scalars['String']['input']
  title: Scalars['String']['input']
}

export type UpdatePersonInput = {
  adult?: InputMaybe<Scalars['Boolean']['input']>
  alsoKnownAs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>
  biography?: InputMaybe<Scalars['String']['input']>
  birthday?: InputMaybe<Scalars['DateTime']['input']>
  deathday?: InputMaybe<Scalars['DateTime']['input']>
  gender?: InputMaybe<GenderType>
  homePage?: InputMaybe<Scalars['String']['input']>
  knownForDepartment?: InputMaybe<Scalars['String']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  placeOfBirth?: InputMaybe<Scalars['String']['input']>
  popularity?: InputMaybe<Scalars['Float']['input']>
  profilePath?: InputMaybe<Scalars['String']['input']>
  tmdbId?: InputMaybe<Scalars['String']['input']>
}

export type UpdateTvEpisodeResponse = {
  data?: Maybe<Episode>
  message?: Maybe<Scalars['String']['output']>
}

export type UpdateTvSeasonResponse = {
  data?: Maybe<Season>
  message?: Maybe<Scalars['String']['output']>
}

export type UpdteEpisodeInput = {
  airDate?: InputMaybe<Scalars['DateTime']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  overview?: InputMaybe<Scalars['String']['input']>
  seasonNumber?: InputMaybe<Scalars['Int']['input']>
}

export type UpdteSeasonInput = {
  airDate?: InputMaybe<Scalars['DateTime']['input']>
  name?: InputMaybe<Scalars['String']['input']>
  overview?: InputMaybe<Scalars['String']['input']>
  seasonNumber?: InputMaybe<Scalars['Int']['input']>
}

export type User = {
  email?: Maybe<Scalars['String']['output']>
  firstName?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  lastName?: Maybe<Scalars['String']['output']>
  name?: Maybe<Scalars['String']['output']>
  profileImage?: Maybe<Scalars['String']['output']>
}

export type VerifyAccountResponse = {
  token?: Maybe<Scalars['String']['output']>
}

export type VerifyLoginOtpData = {
  refreshToken?: Maybe<Scalars['String']['output']>
  token?: Maybe<Scalars['String']['output']>
  user?: Maybe<User>
}

export type VerifyLoginOtpInput = {
  email: Scalars['String']['input']
  otp: Scalars['Int']['input']
}

export type VerifyLoginOtpResponse = {
  data?: Maybe<VerifyLoginOtpData>
  message?: Maybe<Scalars['String']['output']>
}

export type Video = {
  countryCode?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  languageCode?: Maybe<Scalars['String']['output']>
  mediaId?: Maybe<Scalars['ID']['output']>
  mediaType?: Maybe<MediaType>
  official?: Maybe<Scalars['Boolean']['output']>
  publishedAt?: Maybe<Scalars['DateTime']['output']>
  site?: Maybe<Scalars['String']['output']>
  size?: Maybe<Scalars['Int']['output']>
}

export type WatchList = {
  accountId?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  movie?: Maybe<Movie>
  reference?: Maybe<Reference>
  referenceId?: Maybe<Scalars['String']['output']>
  tv?: Maybe<Tv>
}

export type CollectionData = {
  backdropPath?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  name?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  posterPath?: Maybe<Scalars['String']['output']>
  tmdbId?: Maybe<Scalars['Int']['output']>
}

export type CollectionDataToUpdate = {
  backdropData?: InputMaybe<ImageUpdateData>
  moviesToAdd?: InputMaybe<Array<Scalars['ID']['input']>>
  moviesToRemove?: InputMaybe<Array<Scalars['ID']['input']>>
  name?: InputMaybe<Scalars['String']['input']>
  overview?: InputMaybe<Scalars['String']['input']>
  posterData?: InputMaybe<ImageUpdateData>
}

export type CollectionInputData = {
  backdropData?: InputMaybe<ImageData>
  id?: InputMaybe<Scalars['ID']['input']>
  name: Scalars['String']['input']
  overview: Scalars['String']['input']
  posterData?: InputMaybe<ImageData>
  tmdbId: Scalars['Int']['input']
}

export type DeleteFavoriteMovieResponse = {
  message?: Maybe<Scalars['String']['output']>
}

export type DeleteMovieRatingResponse = {
  message?: Maybe<Scalars['String']['output']>
}

export type DeletePersonResponse = {
  message?: Maybe<Scalars['String']['output']>
}

export type DeleteWatchListMovieResponse = {
  message?: Maybe<Scalars['String']['output']>
}

export type FavoriteMovieInput = {
  reference?: InputMaybe<Reference>
  referenceId?: InputMaybe<Scalars['String']['input']>
}

export type FavoriteMovieResponse = {
  favorite?: Maybe<Array<Maybe<Favorite>>>
  message: Scalars['String']['output']
}

export type GenreData = {
  id?: Maybe<Scalars['ID']['output']>
  name?: Maybe<Scalars['String']['output']>
}

export type GetCastCrewResponse = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Credits>>>
}

export type GetPersonMovieResponse = {
  count?: Maybe<Scalars['Int']['output']>
  data?: Maybe<Array<Maybe<Movie>>>
}

export type ImageData = {
  aspectRatio: Scalars['Float']['input']
  filePath: Scalars['String']['input']
  height: Scalars['Int']['input']
  languageCode: Scalars['String']['input']
  width: Scalars['Int']['input']
}

export type ImageUpdateData = {
  aspectRatio?: InputMaybe<Scalars['Float']['input']>
  filePath?: InputMaybe<Scalars['String']['input']>
  height?: InputMaybe<Scalars['Int']['input']>
  languageCode?: InputMaybe<Scalars['String']['input']>
  width?: InputMaybe<Scalars['Int']['input']>
}

export type MovieData = {
  adult?: Maybe<Scalars['Boolean']['output']>
  backdropPath?: Maybe<Array<Maybe<Scalars['ID']['output']>>>
  budget?: Maybe<Scalars['Int']['output']>
  genreIds?: Maybe<Array<Maybe<Scalars['ID']['output']>>>
  homePage?: Maybe<Scalars['String']['output']>
  id?: Maybe<Scalars['ID']['output']>
  originalLanguage?: Maybe<Scalars['String']['output']>
  originalTitle?: Maybe<Scalars['String']['output']>
  overview?: Maybe<Scalars['String']['output']>
  popularity?: Maybe<Scalars['Float']['output']>
  posterPath?: Maybe<Array<Maybe<Scalars['ID']['output']>>>
  releaseDate?: Maybe<Scalars['String']['output']>
  revenue?: Maybe<Scalars['Int']['output']>
  runtime?: Maybe<Scalars['Int']['output']>
  status?: Maybe<Scalars['String']['output']>
  tagline?: Maybe<Scalars['String']['output']>
  title?: Maybe<Scalars['String']['output']>
  video?: Maybe<Scalars['Boolean']['output']>
  voteAverage?: Maybe<Scalars['Float']['output']>
  voteCount?: Maybe<Scalars['Int']['output']>
}

export type MovieRatingResponse = {
  message: Scalars['String']['output']
  rating?: Maybe<Rating>
}

export type WatchListMovieInput = {
  reference?: InputMaybe<Reference>
  referenceId?: InputMaybe<Scalars['String']['input']>
}

export type WatchListMovieResponse = {
  message: Scalars['String']['output']
  watchList?: Maybe<WatchList>
}

export type UserFragmentFragment = {
  id?: string | null
  firstName?: string | null
  email?: string | null
  lastName?: string | null
  name?: string | null
  profileImage?: string | null
}

export type EmailPasswordLogInMutationVariables = Exact<{
  data: EmailPasswordLogInData
}>

export type EmailPasswordLogInMutation = {
  emailPasswordLogIn?: {
    data?: {
      token?: string | null
      refreshToken?: string | null
      user?: UserFragmentFragment | null
    } | null
  } | null
}

export type LogoutMutationVariables = Exact<{ [key: string]: never }>

export type LogoutMutation = { logout?: { message?: string | null } | null }

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never }>

export type GetCurrentUserQuery = {
  getCurrentUser?: UserFragmentFragment | null
}

export type RefreshTokenQueryVariables = Exact<{
  data: RefreshTokenInput
}>

export type RefreshTokenQuery = {
  refreshToken?: { token?: string | null } | null
}

export const UserFragmentFragmentDoc = gql`
  fragment UserFragment on User {
    id
    firstName
    email
    lastName
    name
    profileImage
  }
`
export const EmailPasswordLogInDocument = gql`
  mutation EmailPasswordLogIn($data: EmailPasswordLogInData!) {
    emailPasswordLogIn(data: $data) {
      data {
        token
        refreshToken
        user {
          ...UserFragment
        }
      }
    }
  }
  ${UserFragmentFragmentDoc}
`
export const LogoutDocument = gql`
  mutation Logout {
    logout {
      message
    }
  }
`
export const GetCurrentUserDocument = gql`
  query GetCurrentUser {
    getCurrentUser {
      ...UserFragment
    }
  }
  ${UserFragmentFragmentDoc}
`
export const RefreshTokenDocument = gql`
  query RefreshToken($data: RefreshTokenInput!) {
    refreshToken(data: $data) {
      token
    }
  }
`

export type SdkFunctionWrapper = <T>(
  action: (requestHeaders?: Record<string, string>) => Promise<T>,
  operationName: string,
  operationType?: string,
  variables?: any,
) => Promise<T>

const defaultWrapper: SdkFunctionWrapper = (
  action,
  _operationName,
  _operationType,
  _variables,
) => action()

export function getSdk(
  client: GraphQLClient,
  withWrapper: SdkFunctionWrapper = defaultWrapper,
) {
  return {
    EmailPasswordLogIn(
      variables: EmailPasswordLogInMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<EmailPasswordLogInMutation> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<EmailPasswordLogInMutation>({
            document: EmailPasswordLogInDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'EmailPasswordLogIn',
        'mutation',
        variables,
      )
    },
    Logout(
      variables?: LogoutMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<LogoutMutation> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<LogoutMutation>({
            document: LogoutDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'Logout',
        'mutation',
        variables,
      )
    },
    GetCurrentUser(
      variables?: GetCurrentUserQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<GetCurrentUserQuery> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<GetCurrentUserQuery>({
            document: GetCurrentUserDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'GetCurrentUser',
        'query',
        variables,
      )
    },
    RefreshToken(
      variables: RefreshTokenQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<RefreshTokenQuery> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<RefreshTokenQuery>({
            document: RefreshTokenDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'RefreshToken',
        'query',
        variables,
      )
    },
  }
}
export type Sdk = ReturnType<typeof getSdk>
