/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export type APIClassificationLevelStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type APIClassificationLevelColor =
  | "RED"
  | "RED_BOLD"
  | "ORANGE"
  | "YELLOW"
  | "GREEN"
  | "BLUE"
  | "NAVY"
  | "TEAL"
  | "PURPLE"
  | "GREY"
  | "LIME";

/** Inline comment resolution status */
export type APIInlineCommentResolutionStatus =
  | "open"
  | "reopened"
  | "resolved"
  | "dangling";

/** The sort fields for versions. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIVersionSortOrder = "modified-date" | "-modified-date";

/** The sort fields for spaces. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APISpaceSortOrder =
  | "id"
  | "-id"
  | "key"
  | "-key"
  | "name"
  | "-name";

/** The sort fields for pages. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIPageSortOrder =
  | "id"
  | "-id"
  | "created-date"
  | "-created-date"
  | "modified-date"
  | "-modified-date"
  | "title"
  | "-title";

/** The sort fields for custom content. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APICustomContentSortOrder =
  | "id"
  | "-id"
  | "created-date"
  | "-created-date"
  | "modified-date"
  | "-modified-date"
  | "title"
  | "-title";

/** The sort fields for child custom content. The default sort direction is ascending by id. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIChildCustomContentSortOrder =
  | "created-date"
  | "-created-date"
  | "id"
  | "-id"
  | "modified-date"
  | "-modified-date";

/** The sort fields for child pages. The default sort direction is ascending by child-position. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIChildPageSortOrder =
  | "created-date"
  | "-created-date"
  | "id"
  | "-id"
  | "child-position"
  | "-child-position"
  | "modified-date"
  | "-modified-date";

/** The sort fields for labels. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APILabelSortOrder =
  | "created-date"
  | "-created-date"
  | "id"
  | "-id"
  | "name"
  | "-name";

/** The sort fields for hierarchical content types. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIContentSortOrder =
  | "created-date"
  | "-created-date"
  | "id"
  | "-id"
  | "modified-date"
  | "-modified-date"
  | "child-position"
  | "-child-position"
  | "title"
  | "-title";

/** The sort fields for content properties. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIContentPropertySortOrder = "key" | "-key";

/** The sort fields for comments. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APICommentSortOrder =
  | "created-date"
  | "-created-date"
  | "modified-date"
  | "-modified-date";

/** The sort fields for blog posts. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIBlogPostSortOrder =
  | "id"
  | "-id"
  | "created-date"
  | "-created-date"
  | "modified-date"
  | "-modified-date";

/** The sort fields for attachments. The default sort direction is ascending. To sort in descending order, append a `-` character before the sort field. For example, `fieldName` or `-fieldName`. */
export type APIAttachmentSortOrder =
  | "created-date"
  | "-created-date"
  | "modified-date"
  | "-modified-date";

/** The account status of the user. */
export type APIAccountStatus = "active" | "inactive" | "closed" | "unknown";

/** The account type of the user. */
export type APIAccountType = "atlassian" | "app" | "customer" | "unknown";

/** The status of the space. */
export type APISpaceStatus = "current" | "archived";

/** The type of space. */
export type APISpaceType =
  | "global"
  | "collaboration"
  | "knowledge_base"
  | "personal";

/** The role type. */
export type APIRoleType = "SYSTEM" | "CUSTOM";

/** The principal type. */
export type APIPrincipalType = "USER" | "GROUP" | "ACCESS_CLASS";

/** The type of ancestor. */
export type APIAncestorType =
  | "page"
  | "whiteboard"
  | "database"
  | "embed"
  | "folder";

/** Content type of the parent, or null if there is no parent. */
export type APIParentContentType =
  | "page"
  | "whiteboard"
  | "database"
  | "embed"
  | "folder";

/** The status of the content. */
export type APIOnlyArchivedAndCurrentContentStatus = "current" | "archived";

/** The status of the content. */
export type APIBlogPostContentStatus =
  | "current"
  | "draft"
  | "historical"
  | "trashed"
  | "deleted"
  | "any";

/** The status of the content. */
export type APIContentStatus =
  | "current"
  | "draft"
  | "archived"
  | "historical"
  | "trashed"
  | "deleted"
  | "any";

/** The formats a space description can be represented as. A subset of BodyRepresentation. */
export type APISpaceDescriptionBodyRepresentation = "plain" | "view";

/** The formats a custom content body can be represented as. A subset of BodyRepresentation. */
export type APICustomContentBodyRepresentationSingle =
  | "raw"
  | "storage"
  | "atlas_doc_format"
  | "view"
  | "export_view"
  | "anonymous_export_view";

/** The formats a custom content body can be represented as. A subset of BodyRepresentation. */
export type APICustomContentBodyRepresentation =
  | "raw"
  | "storage"
  | "atlas_doc_format";

/** The primary formats a body can be represented as. A subset of BodyRepresentation. These formats are the only allowed formats in certain use cases. */
export type APIPrimaryBodyRepresentationSingle =
  | "storage"
  | "atlas_doc_format"
  | "view"
  | "export_view"
  | "anonymous_export_view"
  | "styled_view"
  | "editor";

/** The primary formats a body can be represented as. A subset of BodyRepresentation. These formats are the only allowed formats in certain use cases. */
export type APIPrimaryBodyRepresentation = "storage" | "atlas_doc_format";

export interface APIAdminKeyResponse {
  /** User identifier. */
  accountId?: string;
  /**
   * Timestamp in UTC that represents when the admin key will expire. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  expirationTime?: string;
}

export interface APIAttachmentSingle {
  /** ID of the attachment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /**
   * Date and time when the attachment was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /**
   * ID of the containing page.
   *
   * Note: This is only returned if the attachment has a container that is a page.
   */
  pageId?: string;
  /**
   * ID of the containing blog post.
   *
   * Note: This is only returned if the attachment has a container that is a blog post.
   */
  blogPostId?: string;
  /**
   * ID of the containing custom content.
   *
   * Note: This is only returned if the attachment has a container that is custom content.
   */
  customContentId?: string;
  /** Media Type for the attachment. */
  mediaType?: string;
  /** Media Type description for the attachment. */
  mediaTypeDescription?: string;
  /** Comment for the attachment. */
  comment?: string;
  /** File ID of the attachment. This is the ID referenced in `atlas_doc_format` bodies and is distinct from the attachment ID. */
  fileId?: string;
  /**
   * File size of the attachment.
   * @format int64
   */
  fileSize?: number;
  /** WebUI link of the attachment. */
  webuiLink?: string;
  /** Download link of the attachment. */
  downloadLink?: string;
  version?: APIVersion;
  labels?: {
    results?: APILabel[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  properties?: {
    results?: APIContentProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  versions?: {
    results?: APIVersion[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  _links?: APIAttachmentLinks;
}

export interface APIAttachmentBulk {
  /** ID of the attachment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /**
   * Date and time when the attachment was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /**
   * ID of the containing page.
   *
   * Note: This is only returned if the attachment has a container that is a page.
   */
  pageId?: string;
  /**
   * ID of the containing blog post.
   *
   * Note: This is only returned if the attachment has a container that is a blog post.
   */
  blogPostId?: string;
  /**
   * ID of the containing custom content.
   *
   * Note: This is only returned if the attachment has a container that is custom content.
   */
  customContentId?: string;
  /** Media Type for the attachment. */
  mediaType?: string;
  /** Media Type description for the attachment. */
  mediaTypeDescription?: string;
  /** Comment for the attachment. */
  comment?: string;
  /** File ID of the attachment. This is the ID referenced in `atlas_doc_format` bodies and is distinct from the attachment ID. */
  fileId?: string;
  /**
   * File size of the attachment.
   * @format int64
   */
  fileSize?: number;
  /** WebUI link of the attachment. */
  webuiLink?: string;
  /** Download link of the attachment. */
  downloadLink?: string;
  version?: APIVersion;
  _links?: APIAttachmentLinks;
}

export interface APIBlogPostSingle {
  /** ID of the blog post. */
  id?: string;
  /** The status of the content. */
  status?: APIBlogPostContentStatus;
  /** Title of the blog post. */
  title?: string;
  /** ID of the space the blog post is in. */
  spaceId?: string;
  /** The account ID of the user who created this blog post originally. */
  authorId?: string;
  /**
   * Date and time when the blog post was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodySingle;
  labels?: {
    results?: APILabel[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  properties?: {
    results?: APIContentProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  likes?: {
    results?: APILike[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  versions?: {
    results?: APIVersion[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  /** Whether the blog post has been favorited by the current user. */
  isFavoritedByCurrentUser?: boolean;
  _links?: APIAbstractPageLinks;
}

export interface APIBlogPostBulk {
  /** ID of the blog post. */
  id?: string;
  /** The status of the content. */
  status?: APIBlogPostContentStatus;
  /** Title of the blog post. */
  title?: string;
  /** ID of the space the blog post is in. */
  spaceId?: string;
  /** The account ID of the user who created this blog post originally. */
  authorId?: string;
  /**
   * Date and time when the blog post was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  _links?: APIAbstractPageLinks;
}

/** Contains fields for each representation type requested. */
export interface APITaskBodySingle {
  storage?: APIBodyType;
  atlas_doc_format?: APIBodyType;
}

/** Contains fields for each representation type requested. */
export interface APIBodySingle {
  storage?: APIBodyType;
  atlas_doc_format?: APIBodyType;
  view?: APIBodyType;
}

/** Contains fields for each representation type requested. */
export interface APIBodyBulk {
  storage?: APIBodyType;
  atlas_doc_format?: APIBodyType;
}

export interface APIBodyType {
  /** Type of content representation used for the value field. */
  representation?: string;
  /** Body of the content, in the format found in the representation field. */
  value?: string;
}

export interface APIContentIdToContentTypeResponse {
  /**
   * JSON object containing all requested content ids as keys and their associated content types as the values.
   * Duplicate content ids in the request will be returned under a single key in the response. For built-in content
   * types, the enumerations are as specified. Custom content ids will be mapped to their associated type.
   */
  results?: Record<
    string,
    | "page"
    | "blogpost"
    | "attachment"
    | "footer-comment"
    | "inline-comment"
    | string
  >;
}

export interface APIContentProperty {
  /** ID of the property */
  id?: string;
  /** Key of the property */
  key?: string;
  /** Value of the property. Must be a valid JSON value. */
  value?: any;
  version?: APIVersion;
}

export interface APIContentPropertyCreateRequest {
  /** Key of the content property */
  key?: string;
  /** Value of the content property. */
  value?: any;
}

export interface APIContentPropertyUpdateRequest {
  /** Key of the content property */
  key?: string;
  /** Value of the content property. */
  value?: any;
  /** New version number and associated message */
  version?: {
    /**
     * Version number of the new version. Should be 1 more than the current version number.
     * @format int32
     */
    number?: number;
    /** Message to be associated with the new version. */
    message?: string;
  };
}

export interface APICustomContentSingle {
  /** ID of the custom content. */
  id?: string;
  /** The type of custom content. */
  type?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the custom content. */
  title?: string;
  /**
   * ID of the space the custom content is in.
   *
   * Note: This is always returned, regardless of if the custom content has a container that is a space.
   */
  spaceId?: string;
  /**
   * ID of the containing page.
   *
   * Note: This is only returned if the custom content has a container that is a page.
   */
  pageId?: string;
  /**
   * ID of the containing blog post.
   *
   * Note: This is only returned if the custom content has a container that is a blog post.
   */
  blogPostId?: string;
  /**
   * ID of the containing custom content.
   *
   * Note: This is only returned if the custom content has a container that is custom content.
   */
  customContentId?: string;
  /** The account ID of the user who created this custom content originally. */
  authorId?: string;
  /**
   * Date and time when the custom content was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  labels?: {
    results?: APILabel[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  properties?: {
    results?: APIContentProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  versions?: {
    results?: APIVersion[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  /** Contains fields for each representation type requested. */
  body?: APICustomContentBodySingle;
  _links?: APICustomContentLinks;
}

export interface APICustomContentBulk {
  /** ID of the custom content. */
  id?: string;
  /** The type of custom content. */
  type?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the custom content. */
  title?: string;
  /**
   * ID of the space the custom content is in.
   *
   * Note: This is always returned, regardless of if the custom content has a container that is a space.
   */
  spaceId?: string;
  /**
   * ID of the containing page.
   *
   * Note: This is only returned if the custom content has a container that is a page.
   */
  pageId?: string;
  /**
   * ID of the containing blog post.
   *
   * Note: This is only returned if the custom content has a container that is a blog post.
   */
  blogPostId?: string;
  /**
   * ID of the containing custom content.
   *
   * Note: This is only returned if the custom content has a container that is custom content.
   */
  customContentId?: string;
  /** The account ID of the user who created this custom content originally. */
  authorId?: string;
  /**
   * Date and time when the custom content was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APICustomContentBodyBulk;
  _links?: APICustomContentLinks;
}

/** Contains fields for each representation type requested. */
export interface APICustomContentBodySingle {
  raw?: APIBodyType;
  storage?: APIBodyType;
  atlas_doc_format?: APIBodyType;
  view?: APIBodyType;
}

/** Contains fields for each representation type requested. */
export interface APICustomContentBodyBulk {
  raw?: APIBodyType;
  storage?: APIBodyType;
  atlas_doc_format?: APIBodyType;
}

export interface APIDetailedVersion {
  /**
   * The current version number.
   * @format int32
   */
  number?: number;
  /** The account ID of the user who created this version. */
  authorId?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** Describes if the content type is modified in this version (e.g. page to blog) */
  contentTypeModified?: boolean;
  /** The account IDs of users that collaborated on this version. */
  collaborators?: string[];
  /**
   * The version number of the version prior to this current content update.
   * @format int32
   */
  prevVersion?: number;
  /**
   * The version number of the version after this current content update.
   * @format int32
   */
  nextVersion?: number;
}

export interface APILabel {
  /** ID of the label. */
  id?: string;
  /** Name of the label. */
  name?: string;
  /** Prefix of the label. */
  prefix?: string;
}

export interface APILike {
  /** Account ID. */
  accountId?: string;
}

export interface APIOperation {
  /** The type of operation. */
  operation?: string;
  /** The type of entity the operation type targets. */
  targetType?: string;
}

/** The list of operations permitted on entity. */
export interface APIPermittedOperationsResponse {
  operations?: APIOperation[];
}

export interface APIPageSingle {
  /** ID of the page. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the page. */
  title?: string;
  /** ID of the space the page is in. */
  spaceId?: string;
  /** ID of the parent page, or null if there is no parent page. */
  parentId?: string;
  /** Content type of the parent, or null if there is no parent. */
  parentType?: APIParentContentType;
  /**
   * Position of child page within the given parent page tree.
   * @format int32
   */
  position?: number | null;
  /** The account ID of the user who created this page originally. */
  authorId?: string;
  /** The account ID of the user who owns this page. */
  ownerId?: string | null;
  /** The account ID of the user who owned this page previously, or null if there is no previous owner. */
  lastOwnerId?: string | null;
  /**
   * Date and time when the page was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodySingle;
  labels?: {
    results?: APILabel[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  properties?: {
    results?: APIContentProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  likes?: {
    results?: APILike[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  versions?: {
    results?: APIVersion[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  /** Whether the page has been favorited by the current user. */
  isFavoritedByCurrentUser?: boolean;
  _links?: APIAbstractPageLinks;
}

export interface APIPageBulk {
  /** ID of the page. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the page. */
  title?: string;
  /** ID of the space the page is in. */
  spaceId?: string;
  /** ID of the parent page, or null if there is no parent page. */
  parentId?: string;
  /** Content type of the parent, or null if there is no parent. */
  parentType?: APIParentContentType;
  /**
   * Position of child page within the given parent page tree.
   * @format int32
   */
  position?: number | null;
  /** The account ID of the user who created this page originally. */
  authorId?: string;
  /** The account ID of the user who owns this page. */
  ownerId?: string | null;
  /** The account ID of the user who owned this page previously, or null if there is no previous owner. */
  lastOwnerId?: string | null;
  /** The subtype of the page. */
  subtype?: string | null;
  /**
   * Date and time when the page was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  _links?: APIAbstractPageLinks;
}

export interface APIPageBodyWrite {
  /** Type of content representation used for the value field. */
  representation?: "storage" | "atlas_doc_format" | "wiki";
  /** Body of the page, in the format found in the representation field. */
  value?: string;
}

/**
 * Body of the page. Only one body format should be specified as the property
 * for this object, e.g. `storage`.
 */
export interface APIPageNestedBodyWrite {
  storage?: APIPageBodyWrite;
  atlas_doc_format?: APIPageBodyWrite;
  wiki?: APIPageBodyWrite;
}

export interface APIBlogPostBodyWrite {
  /** Type of content representation used for the value field. */
  representation?: "storage" | "atlas_doc_format" | "wiki";
  /** Body of the blog post, in the format found in the representation field. */
  value?: string;
}

/**
 * Body of the blog post. Only one body format should be specified as the property
 * for this object, e.g. `storage`.
 */
export interface APIBlogPostNestedBodyWrite {
  storage?: APIBlogPostBodyWrite;
  atlas_doc_format?: APIBlogPostBodyWrite;
  wiki?: APIBlogPostBodyWrite;
}

export interface APICommentBodyWrite {
  /** Type of content representation used for the value field. */
  representation?: "storage" | "atlas_doc_format" | "wiki";
  /** Body of the comment, in the format found in the representation field. */
  value?: string;
}

/**
 * Body of the comment. Only one body format should be specified as the property
 * for this object, e.g. `storage`.
 */
export interface APICommentNestedBodyWrite {
  storage?: APICommentBodyWrite;
  atlas_doc_format?: APICommentBodyWrite;
  wiki?: APICommentBodyWrite;
}

export interface APICustomContentBodyWrite {
  /** Type of content representation used for the value field. */
  representation?: "storage" | "atlas_doc_format" | "raw";
  /** Body of the custom content, in the format found in the representation field. */
  value?: string;
}

/**
 * Body of the custom content. Only one body format should be specified as the property
 * for this object, e.g. `storage`.
 */
export interface APICustomContentNestedBodyWrite {
  storage?: APICustomContentBodyWrite;
  atlas_doc_format?: APICustomContentBodyWrite;
  raw?: APICustomContentBodyWrite;
}

export interface APIChildPage {
  /** ID of the page. */
  id?: string;
  /** The status of the content. */
  status?: APIOnlyArchivedAndCurrentContentStatus;
  /** Title of the page. */
  title?: string;
  /** ID of the space the page is in. */
  spaceId?: string;
  /**
   * Position of child page within the given parent page tree.
   * @format int32
   */
  childPosition?: number | null;
}

export interface APIChildCustomContent {
  /** ID of the child custom content. */
  id?: string;
  /** The status of the content. */
  status?: APIOnlyArchivedAndCurrentContentStatus;
  /** Title of the custom content. */
  title?: string;
  /** Custom content type. */
  type?: string;
  /** ID of the space the custom content is in. */
  spaceId?: string;
}

export interface APIChildrenResponse {
  /** ID of the child content. */
  id?: string;
  /** The status of the content. */
  status?: APIOnlyArchivedAndCurrentContentStatus;
  /** Title of the child content. */
  title?: string;
  /** Hierarchical content type (database/embed/folder/page/whiteboard). */
  type?: string;
  /** ID of the space the content is in. */
  spaceId?: string;
  /**
   * Numerical value indicating position of the content relative to its siblings (with the same parentId) within the content tree.
   * If the content is sorted by childPosition, it will reflect the default content ordering within the content tree.
   * @format int32
   */
  childPosition?: number | null;
}

export interface APIDescendantsResponse {
  /** ID of the descendant. */
  id?: string;
  /** The status of the content. */
  status?: APIOnlyArchivedAndCurrentContentStatus;
  /** Title of the descendant. */
  title?: string;
  /** Hierarchical content type (database/embed/folder/page/whiteboard). */
  type?: string;
  /** ID of the parent content. */
  parentId?: string;
  /**
   * Depth of the descendant in the content tree relative to the content specified in the request.
   * @format int32
   */
  depth?: number;
  /**
   * Numerical value indicating position of the content relative to its siblings (with the same parentId) within the content tree.
   * If the content is sorted by childPosition, it will reflect the default content ordering within the content tree.
   * @format int32
   */
  childPosition?: number | null;
}

export interface APIWhiteboardSingle {
  /** ID of the whiteboard. */
  id?: string;
  /** The content type of the object. */
  type?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the whiteboard. */
  title?: string;
  /** ID of the parent content, or null if there is no parent content. */
  parentId?: string;
  /** Content type of the parent, or null if there is no parent. */
  parentType?: APIParentContentType;
  /**
   * Position of the whiteboard within the given parent page tree.
   * @format int32
   */
  position?: number | null;
  /** The account ID of the user who created this whiteboard originally. */
  authorId?: string;
  /** The account ID of the user who owns this whiteboard. */
  ownerId?: string;
  /**
   * Date and time when the whiteboard was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  _links?: APIWhiteboardLinks;
}

export interface APIDatabaseSingle {
  /** ID of the database. */
  id?: string;
  /** The content type of the object. */
  type?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the database. */
  title?: string;
  /** ID of the parent content, or null if there is no parent content. */
  parentId?: string;
  /** Content type of the parent, or null if there is no parent. */
  parentType?: APIParentContentType;
  /**
   * Position of the database within the given parent page tree.
   * @format int32
   */
  position?: number | null;
  /** The account ID of the user who created this database originally. */
  authorId?: string;
  /** The account ID of the user who owns this database. */
  ownerId?: string;
  /**
   * Date and time when the database was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  _links?: APIDatabaseLinks;
}

export interface APISmartLinkSingle {
  /** ID of the Smart Link in the content tree. */
  id?: string;
  /** The content type of the object. */
  type?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the Smart Link in the content tree. */
  title?: string;
  /** ID of the parent content, or null if there is no parent content. */
  parentId?: string;
  /** Content type of the parent, or null if there is no parent. */
  parentType?: APIParentContentType;
  /**
   * Position of the Smart Link within the given parent page tree.
   * @format int32
   */
  position?: number | null;
  /** The account ID of the user who created this Smart Link in the content tree originally. */
  authorId?: string;
  /** The account ID of the user who owns this Smart Link in the content tree. */
  ownerId?: string;
  /**
   * Date and time when the Smart Link in the content tree was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** The embedded URL of the Smart Link. If the Smart Link does not have an embedded URL, this property will not be included in the response. */
  embedUrl?: string;
  version?: APIVersion;
  _links?: APISmartLinkLinks;
}

export interface APIFolderSingle {
  /** ID of the folder. */
  id?: string;
  /** The content type of the object. */
  type?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the folder. */
  title?: string;
  /** ID of the parent content, or null if there is no parent content. */
  parentId?: string;
  /** Content type of the parent, or null if there is no parent. */
  parentType?: APIParentContentType;
  /**
   * Position of the folder within the given parent page tree.
   * @format int32
   */
  position?: number | null;
  /** The account ID of the user who created this folder. */
  authorId?: string;
  /** The account ID of the user who owns this folder. */
  ownerId?: string;
  /**
   * Date and time when the folder was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  version?: APIVersion;
  _links?: APIFolderLinks;
}

export interface APIAncestor {
  /** ID of the ancestor */
  id?: string;
  /** The type of ancestor. */
  type?: APIAncestorType;
}

export interface APIRedaction {
  /** List of specific text ranges to redact within this section */
  redactions?: APIRedactionPointer[];
}

export interface APIRedactionPointer {
  /**
   * JSON pointer indicating the exact location within the content structure
   * where redaction should be applied. Points to the text node containing the content to redact.
   */
  pointer: string;
  /**
   * Starting character index (zero-based) within the target text where redaction begins.
   * @min 0
   */
  from?: number;
  /**
   * Ending character index (zero-based) within the target text where redaction ends (exclusive).
   * Must be greater than or equal to 'from' value.
   * @min 0
   */
  to?: number;
  /** Optional human-readable reason for the redaction. Used for audit trails and compliance documentation. */
  reason?: string | null;
}

/**
 * Response containing details of all redactions that were applied to the content.
 * Each redaction includes a unique ID for restoration, except that code block redactions cannot be restored.
 */
export interface APIRedactionResponse {
  body?: APIRedactionSectionResponse;
  title?: APIRedactionSectionResponse;
}

export interface APIRedactionSectionResponse {
  /** List of redactions that were applied to this section */
  redactions?: APIRedactionPointerResponse[];
}

export interface APIRedactionPointerResponse {
  /** JSON pointer indicating where the redaction was applied */
  pointer?: string;
  /** Starting character index where redaction was applied */
  from?: number;
  /** Ending character index where redaction was applied */
  to?: number;
  /** Reason for the redaction */
  reason?: string;
  /**
   * Unique identifier for this redaction. Can be used to restore the redacted content later.
   * @format uuid
   */
  redactionId?: string;
}

export interface APISpaceSingle {
  /** ID of the space. */
  id?: string;
  /** Key of the space. */
  key?: string;
  /** Name of the space. */
  name?: string;
  /** The type of space. */
  type?: APISpaceType;
  /** The status of the space. */
  status?: APISpaceStatus;
  /** The account ID of the user who created this space originally. */
  authorId?: string;
  /**
   * Date and time when the space was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** ID of the space's homepage. */
  homepageId?: string;
  /** Contains fields for each representation type requested. */
  description?: APISpaceDescription;
  /** The icon of the space */
  icon?: APISpaceIcon;
  labels?: {
    results?: APILabel[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  properties?: {
    results?: APISpaceProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  permissions?: {
    results?: APISpacePermissionAssignment[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  _links?: APISpaceLinks;
}

export interface APISpaceBulk {
  /** ID of the space. */
  id?: string;
  /** Key of the space. */
  key?: string;
  /** Name of the space. */
  name?: string;
  /** The type of space. */
  type?: APISpaceType;
  /** The status of the space. */
  status?: APISpaceStatus;
  /** The account ID of the user who created this space originally. */
  authorId?: string;
  /**
   * Date and time when the space was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** ID of the space's homepage. */
  homepageId?: string;
  /** Contains fields for each representation type requested. */
  description?: APISpaceDescription;
  /** The icon of the space */
  icon?: APISpaceIcon;
  _links?: APISpaceLinks;
}

/** Contains fields for each representation type requested. */
export interface APISpaceDescription {
  plain?: APIBodyType;
  view?: APIBodyType;
}

/** The icon of the space */
export interface APISpaceIcon {
  /** The path (relative to base URL) at which the space's icon can be retrieved. The format should be like `/wiki/download/...` or `/wiki/aa-avatar/...` */
  path?: string;
  /**
   * The path (relative to base URL) that can be used to retrieve a link to download the space icon. 3LO apps should use this link instead of the value provided
   * in the `path` property to retrieve the icon.
   *
   * Currently this field is only returned for `global` spaces and not `personal` spaces.
   */
  apiDownloadLink?: string;
}

export interface APISpacePermission {
  /** The identifier for the space permission. */
  id?: string;
  /** The display name for the space permission. */
  displayName?: string;
  /** Describes the space permission’s usage. */
  description?: string;
  /** The permissions required for this permission to be enabled. */
  requiredPermissionIds?: string[];
}

export interface APISpacePermissionAssignment {
  /** ID of the space permission. */
  id?: string;
  /** The entity the space permissions corresponds to. */
  principal?: {
    type?: "user" | "group" | "role";
    /** ID of the entity. */
    id?: string;
  };
  /** The operation the space permission corresponds to. */
  operation?: {
    /** The type of operation. */
    key?:
      | "use"
      | "create"
      | "read"
      | "update"
      | "delete"
      | "copy"
      | "move"
      | "export"
      | "purge"
      | "purge_version"
      | "administer"
      | "restore"
      | "create_space"
      | "restrict_content"
      | "archive";
    /** The type of entity the operation type targets. */
    targetType?:
      | "page"
      | "blogpost"
      | "comment"
      | "attachment"
      | "whiteboard"
      | "database"
      | "embed"
      | "folder"
      | "space"
      | "application"
      | "userProfile";
  };
}

export interface APISpaceRole {
  /** The identifier for the space role. */
  id?: string;
  /** The role type. */
  type?: APIRoleType;
  /** The display name for the space role. */
  displayName?: string;
  /** The description for the space role’s usage. */
  description?: string;
  /** The space permissions the space role is comprised of. */
  spacePermissions?: string[];
}

export interface APISpaceRoleAssignment {
  /** The principal of the role assignment. */
  principal?: APIPrincipal;
  /** The role to which the principal is assigned. */
  roleId?: string;
}

/** The principal of the role assignment. */
export interface APIPrincipal {
  /** The principal type. */
  principalType?: APIPrincipalType;
  /** The principal ID. */
  principalId?: string;
}

export interface APISpaceProperty {
  /** ID of the space property. */
  id?: string;
  /** Key of the space property. */
  key?: string;
  /** Value of the space property. */
  value?: any;
  /**
   * RFC3339 compliant date time at which the property was created.
   * @format date-time
   */
  createdAt?: string;
  /** Atlassian account ID of the user that created the space property. */
  createdBy?: string;
  version?: {
    /**
     * RFC3339 compliant date time at which the property's current version was created.
     * @format date-time
     */
    createdAt?: string;
    /** Atlassian account ID of the user that created the space property's current version. */
    createdBy?: string;
    /** Message associated with the current version. */
    message?: string;
    /**
     * The space property's current version number.
     * @format int32
     */
    number?: number;
  };
}

export interface APISpacePropertyCreateRequest {
  /** Key of the space property */
  key?: string;
  /** Value of the space property. */
  value?: any;
}

export interface APISpacePropertyUpdateRequest {
  /** Key of the space property */
  key?: string;
  /** Value of the space property. */
  value?: any;
  /** New version number and associated message */
  version?: {
    /**
     * Version number of the new version. Should be 1 more than the current version number.
     * @format int32
     */
    number?: number;
    /** Message to be associated with the new version. */
    message?: string;
  };
}

export interface APITask {
  /** ID of the task. */
  id?: string;
  /** Local ID of the task. This ID is local to the corresponding page or blog post. */
  localId?: string;
  /** ID of the space the task is in. */
  spaceId?: string;
  /** ID of the page the task is in. */
  pageId?: string;
  /** ID of the blog post the task is in. */
  blogPostId?: string;
  /** Status of the task. */
  status?: "complete" | "incomplete";
  /** Contains fields for each representation type requested. */
  body?: APITaskBodySingle;
  /** Account ID of the user who created this task. */
  createdBy?: string;
  /** Account ID of the user to whom this task is assigned. */
  assignedTo?: string;
  /** Account ID of the user who completed this task. */
  completedBy?: string;
  /**
   * Date and time when the task was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /**
   * Date and time when the task was updated. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  updatedAt?: string;
  /**
   * Date and time when the task is due. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  dueAt?: string;
  /**
   * Date and time when the task was completed. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  completedAt?: string;
}

/** This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting. */
export type APIIcon = {
  path: string;
  isDefault: boolean;
} | null;

export interface APIUser {
  /** Display name of the user. */
  displayName?: string;
  /**
   * Time zone of the user. Depending on the user's privacy
   * setting, this may return null.
   */
  timeZone?: string;
  /** Space ID of the user's personal space. Returns null, if no personal space for the user. */
  personalSpaceId?: string;
  /** Whether the user is an external collaborator. */
  isExternalCollaborator?: boolean;
  /** The account status of the user. */
  accountStatus?: APIAccountStatus;
  /** Account ID of the user. */
  accountId?: string;
  /** The email address of the user. Depending on the user's privacy setting, this may return an empty string. */
  email?: string;
  /** The account type of the user. */
  accountType?: APIAccountType;
  /** Public name of the user. */
  publicName?: string;
  /** This object represents an icon. If used as a profilePicture, this may be returned as null, depending on the user's privacy setting. */
  profilePicture?: APIIcon;
}

export interface APIVersion {
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * The version number.
   * @format int32
   */
  number?: number;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** The account ID of the user who created this version. */
  authorId?: string;
}

export interface APIAttachmentVersion {
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * The version number.
   * @format int32
   */
  number?: number;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** The account ID of the user who created this version. */
  authorId?: string;
  attachment?: APIVersionedEntity;
}

export interface APIBlogPostVersion {
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * The version number.
   * @format int32
   */
  number?: number;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** The account ID of the user who created this version. */
  authorId?: string;
  blogpost?: APIVersionedEntity;
}

export interface APIPageVersion {
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * The version number.
   * @format int32
   */
  number?: number;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** The account ID of the user who created this version. */
  authorId?: string;
  page?: APIVersionedEntity;
}

export interface APICustomContentVersion {
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * The version number.
   * @format int32
   */
  number?: number;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** The account ID of the user who created this version. */
  authorId?: string;
  custom?: APIVersionedEntity;
}

export interface APICommentVersion {
  /**
   * Date and time when the version was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
   * @format date-time
   */
  createdAt?: string;
  /** Message associated with the current version. */
  message?: string;
  /**
   * The version number.
   * @format int32
   */
  number?: number;
  /** Describes if this version is a minor version. Email notifications and activity stream updates are not created for minor versions. */
  minorEdit?: boolean;
  /** The account ID of the user who created this version. */
  authorId?: string;
  comment?: APIVersionedEntity;
}

export interface APIVersionedEntity {
  /** Title of the entity. */
  title?: string;
  /** ID of the entity. */
  id?: string;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
}

export interface APIInlineCommentProperties {
  /** Property value used to reference the highlighted element in DOM. */
  inlineMarkerRef?: string;
  /** Text that is highlighted. */
  inlineOriginalSelection?: string;
  /**
   * Deprecated, use `inlineMarkerRef` instead.
   * @deprecated
   */
  "inline-marker-ref"?: string;
  /**
   * Deprecated, use `inlineOriginalSelection` instead.
   * @deprecated
   */
  "inline-original-selection"?: string;
}

export interface APIPageCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the page the comment is in. */
  pageId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  _links?: APICommentLinks;
}

export interface APIPageInlineCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the page the comment is in. */
  pageId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  /** Inline comment resolution status */
  resolutionStatus?: APIInlineCommentResolutionStatus;
  properties?: APIInlineCommentProperties;
  _links?: APICommentLinks;
}

export interface APIBlogPostCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the blog post the comment is in. */
  blogPostId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  _links?: APICommentLinks;
}

export interface APIBlogPostInlineCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the blog post the comment is in. */
  blogPostId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  /** Inline comment resolution status */
  resolutionStatus?: APIInlineCommentResolutionStatus;
  properties?: APIInlineCommentProperties;
  _links?: APICommentLinks;
}

export interface APIChildrenCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the parent comment the child comment is in. */
  parentCommentId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  _links?: APICommentLinks;
}

export interface APIInlineCommentChildrenModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the parent comment the child comment is in. */
  parentCommentId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodyBulk;
  /** Inline comment resolution status */
  resolutionStatus?: APIInlineCommentResolutionStatus;
  properties?: APIInlineCommentProperties;
  _links?: APICommentLinks;
}

export interface APIAttachmentCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the attachment containing the comment. */
  attachmentId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodySingle;
  _links?: APICommentLinks;
}

export interface APICustomContentCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the custom content containing the comment. */
  customContentId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodySingle;
  _links?: APICommentLinks;
}

export interface APIFooterCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the blog post containing the comment if the comment is on a blog post. */
  blogPostId?: string;
  /** ID of the page containing the comment if the comment is on a page. */
  pageId?: string;
  /** ID of the attachment containing the comment if the comment is on an attachment. */
  attachmentId?: string;
  /** ID of the custom content containing the comment if the comment is on a custom content. */
  customContentId?: string;
  /** ID of the parent comment if the comment is a reply. */
  parentCommentId?: string;
  version?: APIVersion;
  properties?: {
    results?: APIContentProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  likes?: {
    results?: APILike[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  versions?: {
    results?: APIVersion[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  /** Contains fields for each representation type requested. */
  body?: APIBodySingle;
  _links?: APICommentLinks;
}

export interface APIInlineCommentModel {
  /** ID of the comment. */
  id?: string;
  /** The status of the content. */
  status?: APIContentStatus;
  /** Title of the comment. */
  title?: string;
  /** ID of the blog post containing the comment if the comment is on a blog post. */
  blogPostId?: string;
  /** ID of the page containing the comment if the comment is on a page. */
  pageId?: string;
  /** ID of the parent comment if the comment is a reply. */
  parentCommentId?: string;
  version?: APIVersion;
  /** Contains fields for each representation type requested. */
  body?: APIBodySingle;
  /** Atlassian Account ID of last person who modified the resolve state of the comment. Null until comment is resolved or reopened. */
  resolutionLastModifierId?: string;
  /**
   * Timestamp of the last modification to the comment's resolution status. Null until comment is resolved or reopened.
   * @format date-time
   */
  resolutionLastModifiedAt?: string;
  /** Inline comment resolution status */
  resolutionStatus?: APIInlineCommentResolutionStatus;
  properties?: {
    results?: APIContentProperty[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
    /** Property value used to reference the highlighted element in DOM. */
    inlineMarkerRef?: string;
    /** Text that is highlighted. */
    inlineOriginalSelection?: string;
    /**
     * Deprecated, use `inlineMarkerRef` instead.
     * @deprecated
     */
    "inline-marker-ref"?: string;
    /**
     * Deprecated, use `inlineOriginalSelection` instead.
     * @deprecated
     */
    "inline-original-selection"?: string;
  };
  operations?: {
    results?: APIOperation[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  likes?: {
    results?: APILike[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  versions?: {
    results?: APIVersion[];
    meta?: APIOptionalFieldMeta;
    _links?: APIOptionalFieldLinks;
  };
  _links?: APICommentLinks;
}

export interface APICreateFooterCommentModel {
  /** ID of the containing blog post, if intending to create a top level footer comment. Do not provide if creating a reply. */
  blogPostId?: string;
  /** ID of the containing page, if intending to create a top level footer comment. Do not provide if creating a reply. */
  pageId?: string;
  /** ID of the parent comment, if intending to create a reply. Do not provide if creating a top level comment. */
  parentCommentId?: string;
  /** ID of the attachment, if intending to create a comment against an attachment. */
  attachmentId?: string;
  /** ID of the custom content, if intending to create a comment against a custom content. */
  customContentId?: string;
  body?: APICommentBodyWrite | APICommentNestedBodyWrite;
}

export interface APICreateInlineCommentModel {
  /** ID of the containing blog post, if intending to create a top level footer comment. Do not provide if creating a reply. */
  blogPostId?: string;
  /** ID of the containing page, if intending to create a top level footer comment. Do not provide if creating a reply. */
  pageId?: string;
  /** ID of the parent comment, if intending to create a reply. Do not provide if creating a top level comment. */
  parentCommentId?: string;
  body?: APICommentBodyWrite | APICommentNestedBodyWrite;
  /** Object describing the text to highlight on the page/blog post. Only applicable for top level inline comments (not replies) and required in that case. */
  inlineCommentProperties?: {
    /** The text to highlight */
    textSelection?: string;
    /** The number of matches for the selected text on the page (should be strictly greater than textSelectionMatchIndex) */
    textSelectionMatchCount?: number;
    /**
     * The match index to highlight. This is zero-based. E.g. if you have 3 occurrences of "hello world" on a page
     * and you want to highlight the second occurrence, you should pass 1 for textSelectionMatchIndex and 3 for textSelectionMatchCount.
     */
    textSelectionMatchIndex?: number;
  };
}

export interface APIUpdateFooterCommentModel {
  version?: {
    /** Number of new version. Should be 1 higher than current version of the comment. */
    number?: number;
    /** Optional message store for the new version. */
    message?: string;
  };
  body?: APICommentBodyWrite | APICommentNestedBodyWrite;
}

export interface APIUpdateInlineCommentModel {
  version?: {
    /** Number of new version. Should be 1 higher than current version of the comment. */
    number?: number;
    /** Optional message store for the new version. */
    message?: string;
  };
  body?: APICommentBodyWrite | APICommentNestedBodyWrite;
  /**
   * Resolved state of the comment. Set to true to resolve the comment, set to false to reopen it. If
   * matching the existing state (i.e. true -> resolved or false -> open/reopened) , no change will occur. A dangling
   * comment cannot be updated.
   */
  resolved?: boolean;
}

export interface APIAbstractPageLinks {
  /** Web UI link of the content. */
  webui?: string;
  /** Edit UI link of the content. */
  editui?: string;
  /** Web UI link of the content. */
  tinyui?: string;
}

export interface APIAttachmentLinks {
  /** Web UI link of the content. */
  webui?: string;
  /** Download link of the content. */
  download?: string;
}

export interface APICustomContentLinks {
  /** Web UI link of the content. */
  webui?: string;
}

export interface APICommentLinks {
  /** Web UI link of the content. */
  webui?: string;
}

export interface APIDatabaseLinks {
  /** Web UI link of the content. */
  webui?: string;
}

export interface APIFolderLinks {
  /** Web UI link of the content. */
  webui?: string;
}

export interface APISmartLinkLinks {
  /** Web UI link of the content. */
  webui?: string;
}

export interface APISpaceLinks {
  /** Web UI link of the space. */
  webui?: string;
}

export interface APIWhiteboardLinks {
  /** Web UI link of the content. */
  webui?: string;
  /** Edit UI link of the content. */
  editui?: string;
}

/** Details about data policies. */
export interface APIDataPolicyMetadata {
  /** Whether the workspace contains any content blocked for (inaccessible to) the requesting client application. */
  anyContentBlocked?: boolean;
}

export interface APIDataPolicySpace {
  /** ID of the space. */
  id?: string;
  /** Key of the space. */
  key?: string;
  /** Name of the space. */
  name?: string;
  /** Contains fields for each representation type requested. */
  description?: APISpaceDescription;
  dataPolicy?: {
    /** Whether the space contains any content blocked for (inaccessible to) the requesting client application. */
    anyContentBlocked?: boolean;
  };
  /** The icon of the space */
  icon?: APISpaceIcon;
  _links?: APISpaceLinks;
}

export interface APIOptionalFieldMeta {
  /** Indicates if there are more available results that can be fetched. */
  hasMore?: boolean;
  /** A token that can be used in the query parameter of the endpoint returned in the `_links` property to retrieve the next set of results. */
  cursor?: string;
}

export interface APIOptionalFieldLinks {
  /** A relative URL that can be used to fetch results beyond what this include parameter retrieves. */
  self?: string;
}

export interface APIMultiEntityLinks {
  /**
   * Used for pagination. Contains the relative URL for the next set of results, using a cursor query parameter.
   * This property will not be present if there is no additional data available.
   */
  next?: string;
  /** Base url of the Confluence site. */
  base?: string;
}

/**
 * ClassificationLevel
 * A unit of [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) defined by an organiation.
 * A classification level may be associated with specific storage and handling requirements or expectations.
 */
export interface APIClassificationLevel {
  /** The ID of the classification level. */
  id?: string;
  /** The status of the classification level. */
  status?: APIClassificationLevelStatus;
  /** The order of the classification level object. */
  order?: number;
  /** The name of the classification level object. */
  name?: string;
  /** The description of the classification level object. */
  description?: string;
  /** The guideline of the classification level object. */
  guideline?: string;
  /** The color of the classification level object. */
  color?: APIClassificationLevelColor;
}

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;

export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown>
  extends Response {
  data: D;
  error: E;
}

type CancelToken = Symbol | string | number;

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public baseUrl: string = "https://{your-domain}/wiki/api/v2";
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private abortControllers = new Map<CancelToken, AbortController>();
  private customFetch = (...fetchParams: Parameters<typeof fetch>) =>
    fetch(...fetchParams);

  private baseApiParams: RequestParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };

  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    Object.assign(this, apiConfig);
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected encodeQueryParam(key: string, value: any) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }

  protected addQueryParam(query: QueryParamsType, key: string) {
    return this.encodeQueryParam(key, query[key]);
  }

  protected addArrayQueryParam(query: QueryParamsType, key: string) {
    const value = query[key];
    return value.map((v: any) => this.encodeQueryParam(key, v)).join("&");
  }

  protected toQueryString(rawQuery?: QueryParamsType): string {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter(
      (key) => "undefined" !== typeof query[key],
    );
    return keys
      .map((key) =>
        Array.isArray(query[key])
          ? this.addArrayQueryParam(query, key)
          : this.addQueryParam(query, key),
      )
      .join("&");
  }

  protected addQueryParams(rawQuery?: QueryParamsType): string {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }

  private contentFormatters: Record<ContentType, (input: any) => any> = {
    [ContentType.Json]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.JsonApi]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.Text]: (input: any) =>
      input !== null && typeof input !== "string"
        ? JSON.stringify(input)
        : input,
    [ContentType.FormData]: (input: any) =>
      Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
              ? JSON.stringify(property)
              : `${property}`,
        );
        return formData;
      }, new FormData()),
    [ContentType.UrlEncoded]: (input: any) => this.toQueryString(input),
  };

  protected mergeRequestParams(
    params1: RequestParams,
    params2?: RequestParams,
  ): RequestParams {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected createAbortSignal = (
    cancelToken: CancelToken,
  ): AbortSignal | undefined => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }

    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };

  public abortRequest = (cancelToken: CancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);

    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };

  public request = async <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams): Promise<HttpResponse<T, E>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || ContentType.Json];
    const responseFormat = format || requestParams.format;

    return this.customFetch(
      `${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`,
      {
        ...requestParams,
        headers: {
          ...(requestParams.headers || {}),
          ...(type && type !== ContentType.FormData
            ? { "Content-Type": type }
            : {}),
        },
        signal:
          (cancelToken
            ? this.createAbortSignal(cancelToken)
            : requestParams.signal) || null,
        body:
          typeof body === "undefined" || body === null
            ? null
            : payloadFormatter(body),
      },
    ).then(async (response) => {
      const r = response.clone() as HttpResponse<T, E>;
      r.data = null as unknown as T;
      r.error = null as unknown as E;

      const data = !responseFormat
        ? r
        : await response[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });

      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }

      if (!response.ok) throw data;
      return data;
    });
  };
}

/**
 * @title The Confluence Cloud REST API v2
 * @version 2.0.0
 * @termsOfService https://developer.atlassian.com/platform/marketplace/atlassian-developer-terms/
 * @baseUrl https://{your-domain}/wiki/api/v2
 * @externalDocs https://developer.atlassian.com/cloud/confluence/rest/v2
 *
 * This document describes Confluence's v2 APIs. This is intended to be an iteration on the existing Confluence Cloud REST API with improvements in both endpoint definitions and performance.
 */
export class ConfluenceAPI<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  adminKey = {
    /**
     * @description Returns information about the admin key if one is currently enabled for the calling user within the site. **[Permissions](https://support.atlassian.com/user-management/docs/give-users-admin-permissions/#Centralized-user-management-content) required**: User must be an organization or site admin.
     *
     * @tags Admin Key
     * @name GetAdminKey
     * @summary Get Admin Key
     * @request GET:/admin-key
     * @response `200` `APIAdminKeyResponse` Returned if an admin key is currently enabled for the calling user.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not currently have an admin key, if the calling user does not have permission to use admin keys, or if the site is not a Confluence Cloud Premium or Enterprise instance.
     */
    getAdminKey: (params: RequestParams = {}) =>
      this.request<APIAdminKeyResponse, void>({
        path: `/admin-key`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Enables admin key access for the calling user within the site. If an admin key already exists for the user, a new one will be issued with an updated expiration time. **Note:** The `durationInMinutes` field within the request body is optional. If the request body is empty or if the `durationInMinutes` is set to 0 minutes, a new admin key will be issued to the calling user with a default duration of 10 minutes. **[Permissions](https://support.atlassian.com/user-management/docs/give-users-admin-permissions/#Centralized-user-management-content) required**: User must be an organization or site admin.
     *
     * @tags Admin Key
     * @name EnableAdminKey
     * @summary Enable Admin Key
     * @request POST:/admin-key
     * @response `200` `APIAdminKeyResponse` Returned if a new admin key is successfully issued for the calling user.
     * @response `400` `void` Returned if the request body contains an invalid `durationInMinutes`.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to use admin keys or if the site is not a Confluence Cloud Premium or Enterprise instance.
     */
    enableAdminKey: (
      data: {
        /**
         * The requested duration of admin key access in minutes, up to a maximum of 60 minutes, after which the issued admin key will automatically expire.
         * @format int32
         * @example 60
         */
        durationInMinutes?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<APIAdminKeyResponse, void>({
        path: `/admin-key`,
        method: "POST",
        body: data,
        format: "json",
        ...params,
      }),

    /**
     * @description Disables admin key access for the calling user within the site. **[Permissions](https://support.atlassian.com/user-management/docs/give-users-admin-permissions/#Centralized-user-management-content) required**: User must be an organization or site admin.
     *
     * @tags Admin Key
     * @name DisableAdminKey
     * @summary Disable Admin Key
     * @request DELETE:/admin-key
     * @response `204` `void` Returned if admin key access was successfully disabled for the calling user or if the user did not have an admin key in the first place.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to use admin keys or if the site is not a Confluence Cloud Premium or Enterprise instance.
     */
    disableAdminKey: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/admin-key`,
        method: "DELETE",
        ...params,
      }),
  };
  attachments = {
    /**
 * @description Returns all attachments. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the container of the attachment.
 *
 * @tags Attachment
 * @name GetAttachments
 * @summary Get attachments
 * @request GET:/attachments
 * @secure
 * @response `200` `{
    results?: (APIAttachmentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested attachments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getAttachments: (
      query?: {
        /** Used to sort the result by a particular field. */
        sort?: APIAttachmentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /** Filter the results to attachments based on their status. By default, `current` and `archived` are used. */
        status?: ("current" | "archived" | "trashed")[];
        /** Filters on the mediaType of attachments. Only one may be specified. */
        mediaType?: string;
        /** Filters on the file-name of attachments. Only one may be specified. */
        filename?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 50
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/attachments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific attachment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment's container.
 *
 * @tags Attachment
 * @name GetAttachmentById
 * @summary Get attachment by id
 * @request GET:/attachments/{id}
 * @secure
 * @response `200` `(APIAttachmentSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested attachment is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested attachment or the attachment was not found.
 */
    getAttachmentById: (
      id: string,
      query?: {
        /** Allows you to retrieve a previously published version. Specify the previous version's number to retrieve its details. */
        version?: number;
        /**
         * Includes labels associated with this attachment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-labels"?: boolean;
        /**
         * Includes content properties associated with this attachment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes operations associated with this attachment in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes versions associated with this attachment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-versions"?: boolean;
        /**
         * Includes the current version associated with this attachment in the response.
         * By default this is included and can be omitted by setting the value to `false`.
         * @default true
         */
        "include-version"?: boolean;
        /**
         * Includes collaborators on the attachment.
         * @default false
         */
        "include-collaborators"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIAttachmentSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/attachments/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete an attachment by id. Deleting an attachment moves the attachment to the trash, where it can be restored later. To permanently delete an attachment (or "purge" it), the endpoint must be called on a **trashed** attachment with the following param `purge=true`. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the container of the attachment. Permission to delete attachments in the space. Permission to administer the space (if attempting to purge).
     *
     * @tags Attachment
     * @name DeleteAttachment
     * @summary Delete attachment
     * @request DELETE:/attachments/{id}
     * @secure
     * @response `204` `void` Returned if the attachment was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided attachment does not exist - The user does not have permissions to view the container of the attachment - The user does not have the needed permissions to delete an attachment in the space
     */
    deleteAttachment: (
      id: number,
      query?: {
        /**
         * If attempting to purge the attachment.
         * @default false
         */
        purge?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/attachments/${id}`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the labels of specific attachment. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the attachment and its corresponding space. Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetAttachmentLabels
 * @summary Get labels for attachment
 * @request GET:/attachments/{id}/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested attachment or the attachment was not found.
 */
    getAttachmentLabels: (
      id: number,
      query?: {
        /** Filter the results to labels based on their prefix. */
        prefix?: "my" | "team" | "global" | "system";
        /** Used to sort the result by a particular field. */
        sort?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/attachments/${id}/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific attachment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the attachment and its corresponding space.
     *
     * @tags Operation
     * @name GetAttachmentOperations
     * @summary Get permitted operations for attachment
     * @request GET:/attachments/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested attachment or the attachment was not found.
     */
    getAttachmentOperations: (id: string, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/attachments/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves all Content Properties tied to a specified attachment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment.
 *
 * @tags Content Properties
 * @name GetAttachmentContentProperties
 * @summary Get content properties for attachment
 * @request GET:/attachments/{attachment-id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified attachment or the attachment was not found.
 */
    getAttachmentContentProperties: (
      attachmentId: string,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/attachments/${attachmentId}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for an attachment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the attachment.
     *
     * @tags Content Properties
     * @name CreateAttachmentProperty
     * @summary Create content property for attachment
     * @request POST:/attachments/{attachment-id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified attachment or the attachment was not found.
     */
    createAttachmentProperty: (
      attachmentId: string,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/attachments/${attachmentId}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified attachment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment.
     *
     * @tags Content Properties
     * @name GetAttachmentContentPropertiesById
     * @summary Get content property for attachment by id
     * @request GET:/attachments/{attachment-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified attachment,the attachment was not found, or the property was not found.
     */
    getAttachmentContentPropertiesById: (
      attachmentId: string,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/attachments/${attachmentId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for attachment by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the attachment.
     *
     * @tags Content Properties
     * @name UpdateAttachmentPropertyById
     * @summary Update content property for attachment by id
     * @request PUT:/attachments/{attachment-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified attachment or the attachment was not found.
     */
    updateAttachmentPropertyById: (
      attachmentId: string,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/attachments/${attachmentId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for an attachment by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to attachment the page.
     *
     * @tags Content Properties
     * @name DeleteAttachmentPropertyById
     * @summary Delete content property for attachment by id
     * @request DELETE:/attachments/{attachment-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified attachment or the attachment was not found.
     */
    deleteAttachmentPropertyById: (
      attachmentId: string,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/attachments/${attachmentId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the versions of specific attachment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment and its corresponding space.
 *
 * @tags Version
 * @name GetAttachmentVersions
 * @summary Get attachment versions
 * @request GET:/attachments/{id}/versions
 * @secure
 * @response `200` `{
    results?: (APIAttachmentVersion)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested attachment versions are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getAttachmentVersions: (
      id: string,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of versions per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APIVersionSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentVersion[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/attachments/${id}/versions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves version details for the specified attachment and version number. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment.
     *
     * @tags Version
     * @name GetAttachmentVersionDetails
     * @summary Get version details for attachment version
     * @request GET:/attachments/{attachment-id}/versions/{version-number}
     * @secure
     * @response `200` `APIDetailedVersion` Returned if the requested version details are successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified attachment, the attachment was not found, or the version number does not exist.
     */
    getAttachmentVersionDetails: (
      attachmentId: string,
      versionNumber: number,
      params: RequestParams = {},
    ) =>
      this.request<APIDetailedVersion, void>({
        path: `/attachments/${attachmentId}/versions/${versionNumber}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the comments of the specific attachment. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment and its corresponding containers.
 *
 * @tags Comment
 * @name GetAttachmentComments
 * @summary Get attachment comments
 * @request GET:/attachments/{id}/footer-comments
 * @secure
 * @response `200` `{
    results?: (APIAttachmentCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the attachment comments were successfully retrieved
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the attachment or associated containers.
 */
    getAttachmentComments: (
      id: string,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /**
         * Version number of the attachment to retrieve comments for. If no version provided, retrieves comments for the latest version.
         * @format int64
         */
        version?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/attachments/${id}/footer-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  blogposts = {
    /**
 * @description Returns all blog posts. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only blog posts that the user has permission to view will be returned.
 *
 * @tags Blog Post
 * @name GetBlogPosts
 * @summary Get blog posts
 * @request GET:/blogposts
 * @secure
 * @response `200` `{
    results?: (APIBlogPostBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested blog posts are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getBlogPosts: (
      query?: {
        /**
         * Filter the results based on blog post ids. Multiple blog post ids can be specified as a comma-separated list.
         * @maxItems 250
         */
        id?: number[];
        /**
         * Filter the results based on space ids. Multiple space ids can be specified as a comma-separated list.
         * @maxItems 100
         */
        "space-id"?: number[];
        /** Used to sort the result by a particular field. */
        sort?: APIBlogPostSortOrder;
        /** Filter the results to blog posts based on their status. By default, `current` is used. */
        status?: ("current" | "deleted" | "trashed")[];
        /** Filter the results to blog posts based on their title. */
        title?: string;
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of blog posts per result to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIBlogPostBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Creates a new blog post in the space specified by the spaceId. By default this will create the blog post as a non-draft, unless the status is specified as draft. If creating a non-draft, the title must not be empty. Currently only supports the storage representation specified in the body.representation enums below
 *
 * @tags Blog Post
 * @name CreateBlogPost
 * @summary Create blog post
 * @request POST:/blogposts
 * @secure
 * @response `200` `(APIBlogPostSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the blog post was created successfully.
 * @response `400` `void` Returned if invalid values were passed in for any of the enums, a REQUIRED parameter was missing, or if the given title is a duplicate in the space
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request
 * @response `404` `void` Returned if: - The provided space does not exist - The user does not have permissions to view the space - The user does not have the needed permissions to create a blog post in the provided space
 * @response `413` `void` Returned if the request is too large in size (over 5 MB)
 */
    createBlogPost: (
      data: {
        /** ID of the space */
        spaceId: string;
        /** The status of the blog post, specifies if the blog post will be created as a new blog post or a draft */
        status?: "current" | "draft";
        /** Title of the blog post, required if creating non-draft. */
        title?: string;
        body?: APIBlogPostBodyWrite | APIBlogPostNestedBodyWrite;
        /** Created date of the blog post in the format of "yyyy-MM-ddTHH:mm:ss.SSSZ". */
        createdAt?: string;
      },
      query?: {
        /**
         * The blog post will be private. Only the user who creates this blog post will have permission to view and edit one.
         * @default false
         */
        private?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIBlogPostSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/blogposts`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post and its corresponding space.
 *
 * @tags Blog Post
 * @name GetBlogPostById
 * @summary Get blog post by id
 * @request GET:/blogposts/{id}
 * @secure
 * @response `200` `(APIBlogPostSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested blog post is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogPostById: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentationSingle;
        /**
         * Retrieve the draft version of this blog post.
         * @default false
         */
        "get-draft"?: boolean;
        /** Filter the blog post being retrieved by its status. */
        status?: ("current" | "trashed" | "deleted" | "historical" | "draft")[];
        /** Allows you to retrieve a previously published version. Specify the previous version's number to retrieve its details. */
        version?: number;
        /**
         * Includes labels associated with this blog post in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-labels"?: boolean;
        /**
         * Includes content properties associated with this blog post in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes operations associated with this blog post in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes likes associated with this blog post in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-likes"?: boolean;
        /**
         * Includes versions associated with this blog post in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-versions"?: boolean;
        /**
         * Includes the current version associated with this blog post in the response.
         * By default this is included and can be omitted by setting the value to `false`.
         * @default true
         */
        "include-version"?: boolean;
        /**
         * Includes whether this blog post has been favorited by the current user.
         * @default false
         */
        "include-favorited-by-current-user-status"?: boolean;
        /**
         * Includes web resources that can be used to render blog post content on a client.
         * @default false
         */
        "include-webresources"?: boolean;
        /**
         * Includes collaborators on the blog post.
         * @default false
         */
        "include-collaborators"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIBlogPostSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/blogposts/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Update a blog post by id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post and its corresponding space. Permission to update blog posts in the space.
 *
 * @tags Blog Post
 * @name UpdateBlogPost
 * @summary Update blog post
 * @request PUT:/blogposts/{id}
 * @secure
 * @response `200` `(APIBlogPostSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested blog post is successfully updated.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The provided blog post does not exist - The user does not have permissions to view the blog post - The user does not have the needed permissions to update a blog post in the space
 */
    updateBlogPost: (
      id: number,
      data: {
        /** Id of the blog post. */
        id: string;
        /**
         * The updated status of the blog post.
         *
         * Note, if you change the status of a blog post from 'current' to 'draft' and it has an existing draft, the existing draft will be deleted in favor of the updated draft.
         * Additionally, this endpoint can be used to restore a 'trashed' or 'deleted' blog post to 'current' status. For restoration, blog post contents will not be updated and only the blog post status will be changed.
         */
        status: "current" | "draft";
        /** Title of the blog post. */
        title: string;
        /**
         * ID of the containing space.
         *
         * This currently **does not support moving the blog post to a different space**.
         */
        spaceId?: string;
        body: APIBlogPostBodyWrite | APIBlogPostNestedBodyWrite;
        version: {
          /**
           * The new version number of the updated blog post.
           * Set this to the current version number plus one, unless you are updating the status to 'draft' which requires a version number of 1.
           *
           * If you don't know the current version number, use Get blog post by id.
           * @format int32
           */
          number?: number;
          /** An optional message to be stored with the version. */
          message?: string;
        };
        /** Created date of the blog post in the format of "yyyy-MM-ddTHH:mm:ss.SSSZ". */
        createdAt?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIBlogPostSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/blogposts/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a blog post by id. By default this will delete blog posts that are non-drafts. To delete a blog post that is a draft, the endpoint must be called on a draft with the following param `draft=true`. Discarded drafts are not sent to the trash and are permanently deleted. Deleting a blog post that is not a draft moves the blog post to the trash, where it can be restored later. To permanently delete a blog post (or "purge" it), the endpoint must be called on a **trashed** blog post with the following param `purge=true`. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post and its corresponding space. Permission to delete blog posts in the space. Permission to administer the space (if attempting to purge).
     *
     * @tags Blog Post
     * @name DeleteBlogPost
     * @summary Delete blog post
     * @request DELETE:/blogposts/{id}
     * @secure
     * @response `204` `void` Returned if the blog post was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided blog post does not exist - The user does not have permissions to view the blog post - The user does not have the needed permissions to delete a blog post in the space
     */
    deleteBlogPost: (
      id: number,
      query?: {
        /**
         * If attempting to purge the blog post.
         * @default false
         */
        purge?: boolean;
        /**
         * If attempting to delete a blog post that is a draft.
         * @default false
         */
        draft?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/blogposts/${id}`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the attachments of specific blog post. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog post and its corresponding space.
 *
 * @tags Attachment
 * @name GetBlogpostAttachments
 * @summary Get attachments for blog post
 * @request GET:/blogposts/{id}/attachments
 * @secure
 * @response `200` `{
    results?: (APIAttachmentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested attachments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogpostAttachments: (
      id: number,
      query?: {
        /** Used to sort the result by a particular field. */
        sort?: APIAttachmentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /** Filter the results to attachments based on their status. By default, `current` and `archived` are used. */
        status?: ("current" | "archived" | "trashed")[];
        /** Filters on the mediaType of attachments. Only one may be specified. */
        mediaType?: string;
        /** Filters on the file-name of attachments. Only one may be specified. */
        filename?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 50
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/attachments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all custom content for a given type within a given blogpost. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content, the container of the custom content (blog post), and the corresponding space.
 *
 * @tags Custom Content
 * @name GetCustomContentByTypeInBlogPost
 * @summary Get custom content by type in blog post
 * @request GET:/blogposts/{id}/custom-content
 * @secure
 * @response `200` `{
    results?: (APICustomContentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested custom content is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the given blog post is not found. Returned if the type of custom content is not found. Note, this is distinct from the type being present, but no instances of the type, which would be a 200 with empty results.
 */
    getCustomContentByTypeInBlogPost: (
      id: number,
      query: {
        /** The type of custom content being requested. See: https://developer.atlassian.com/cloud/confluence/custom-content/ for additional details on custom content. */
        type: string;
        /** Used to sort the result by a particular field. */
        sort?: APICustomContentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field.
         *
         * Note: If the custom content body type is `storage`, the `storage` and `atlas_doc_format` body formats are able to be returned. If the custom content body type is `raw`, only the `raw` body format is able to be returned.
         */
        "body-format"?: APICustomContentBodyRepresentation;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICustomContentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/custom-content`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the labels of specific blog post. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog post and its corresponding space. Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetBlogPostLabels
 * @summary Get labels for blog post
 * @request GET:/blogposts/{id}/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogPostLabels: (
      id: number,
      query?: {
        /** Filter the results to labels based on their prefix. */
        prefix?: "my" | "team" | "global" | "system";
        /** Used to sort the result by a particular field. */
        sort?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the count of likes of specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog post and its corresponding space.
 *
 * @tags Like
 * @name GetBlogPostLikeCount
 * @summary Get like count for blog post
 * @request GET:/blogposts/{id}/likes/count
 * @secure
 * @response `200` `{
  \**
   * The count number
   * @format int64
   *\
    count?: number,

}` Returned if the requested count is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogPostLikeCount: (id: number, params: RequestParams = {}) =>
      this.request<
        {
          /**
           * The count number
           * @format int64
           */
          count?: number;
        },
        void
      >({
        path: `/blogposts/${id}/likes/count`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the account IDs of likes of specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog post and its corresponding space.
 *
 * @tags Like
 * @name GetBlogPostLikeUsers
 * @summary Get account IDs of likes for blog post
 * @request GET:/blogposts/{id}/likes/users
 * @secure
 * @response `200` `{
    results?: (APILike)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested account IDs are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogPostLikeUsers: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of account IDs per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 0
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILike[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/likes/users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves all Content Properties tied to a specified blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
 *
 * @tags Content Properties
 * @name GetBlogpostContentProperties
 * @summary Get content properties for blog post
 * @request GET:/blogposts/{blogpost-id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified blog post or the blog post was not found.
 */
    getBlogpostContentProperties: (
      blogpostId: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${blogpostId}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new property for a blogpost. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the blog post.
     *
     * @tags Content Properties
     * @name CreateBlogpostProperty
     * @summary Create content property for blog post
     * @request POST:/blogposts/{blogpost-id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified blog post or the blog post was not found.
     */
    createBlogpostProperty: (
      blogpostId: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/blogposts/${blogpostId}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
     *
     * @tags Content Properties
     * @name GetBlogpostContentPropertiesById
     * @summary Get content property for blog post by id
     * @request GET:/blogposts/{blogpost-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified blog post,the blog post was not found, or the property was not found.
     */
    getBlogpostContentPropertiesById: (
      blogpostId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/blogposts/${blogpostId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for blog post by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post.
     *
     * @tags Content Properties
     * @name UpdateBlogpostPropertyById
     * @summary Update content property for blog post by id
     * @request PUT:/blogposts/{blogpost-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified blog post or the blog post was not found.
     */
    updateBlogpostPropertyById: (
      blogpostId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/blogposts/${blogpostId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a blogpost by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the blog post.
     *
     * @tags Content Properties
     * @name DeleteBlogpostPropertyById
     * @summary Delete content property for blogpost by id
     * @request DELETE:/blogposts/{blogpost-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified blog post or the blog post was not found.
     */
    deleteBlogpostPropertyById: (
      blogpostId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/blogposts/${blogpostId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the blog post and its corresponding space.
     *
     * @tags Operation
     * @name GetBlogPostOperations
     * @summary Get permitted operations for blog post
     * @request GET:/blogposts/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested blog post or the blog post was not found.
     */
    getBlogPostOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/blogposts/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the versions of specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post and its corresponding space.
 *
 * @tags Version
 * @name GetBlogPostVersions
 * @summary Get blog post versions
 * @request GET:/blogposts/{id}/versions
 * @secure
 * @response `200` `{
    results?: (APIBlogPostVersion)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested blog post versions are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getBlogPostVersions: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of versions per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APIVersionSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIBlogPostVersion[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/versions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves version details for the specified blog post and version number. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the blog post.
     *
     * @tags Version
     * @name GetBlogPostVersionDetails
     * @summary Get version details for blog post version
     * @request GET:/blogposts/{blogpost-id}/versions/{version-number}
     * @secure
     * @response `200` `APIDetailedVersion` Returned if the requested version details are successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified blog post, the blog post was not found, or the version number does not exist.
     */
    getBlogPostVersionDetails: (
      blogpostId: number,
      versionNumber: number,
      params: RequestParams = {},
    ) =>
      this.request<APIDetailedVersion, void>({
        path: `/blogposts/${blogpostId}/versions/${versionNumber}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Redacts sensitive content in a Confluence blog post by replacing specified text ranges with redaction markers. Each redaction in the response includes a unique UUID for restoration (except code block redactions). The response metadata items maintain the same order as the input redaction pointers, and completely overlapping redactions are merged into a single redaction with one UUID. **Note**: This endpoint requires **Atlassian Guard Premium**.
     *
     * @tags Redactions
     * @name PostRedactBlog
     * @summary Redact Content in a Confluence Blog Post
     * @request POST:/blogposts/{id}/redact
     * @secure
     * @response `202` `APIRedactionResponse` Redaction Accepted. The response contains details about the redactions that were applied.
     * @response `400` `void` Invalid request. This can be thrown if - createdAt field is out of date - JSON pointers are invalid
     */
    postRedactBlog: (
      id: number,
      data: {
        /**
         * Timestamp when the content was last updated.
         * @format date-time
         */
        createdAt: string;
        /** Whether to clean up previous versions containing the redaction. When true, historical versions of the content that contain the redacted text will be squashed. */
        cleanHistory: boolean;
        body?: {
          redactions?: APIRedaction[];
        };
        title?: {
          redactions?: APIRedaction[];
        };
      },
      params: RequestParams = {},
    ) =>
      this.request<APIRedactionResponse, void>({
        path: `/blogposts/${id}/redact`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the root footer comments of specific blog post. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog post and its corresponding space.
 *
 * @tags Comment
 * @name GetBlogPostFooterComments
 * @summary Get footer comments for blog post
 * @request GET:/blogposts/{id}/footer-comments
 * @secure
 * @response `200` `{
    results?: (APIBlogPostCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested footer comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogPostFooterComments: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Filter the footer comment being retrieved by its status. */
        status?: ("current" | "deleted" | "trashed" | "historical" | "draft")[];
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of footer comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIBlogPostCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/footer-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the root inline comments of specific blog post. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the blog post and its corresponding space.
 *
 * @tags Comment
 * @name GetBlogPostInlineComments
 * @summary Get inline comments for blog post
 * @request GET:/blogposts/{id}/inline-comments
 * @secure
 * @response `200` `{
    results?: (APIBlogPostInlineCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested inline comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested blog post or the blog post was not found.
 */
    getBlogPostInlineComments: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Filter the inline comment being retrieved by its status. */
        status?: ("current" | "deleted" | "trashed" | "historical" | "draft")[];
        /** Filter the inline comment being retrieved by its resolution status. */
        "resolution-status"?: ("resolved" | "open" | "dangling" | "reopened")[];
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of inline comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIBlogPostInlineCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/blogposts/${id}/inline-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the blog post. 'Permission to edit the blog post is required if trying to view classification level for a draft.
     *
     * @tags Classification Level
     * @name GetBlogPostClassificationLevel
     * @summary Get blog post classification level
     * @request GET:/blogposts/{id}/classification-level
     * @secure
     * @response `200` `APIClassificationLevel` Returned if the requested classification level for a blog post is returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Blog post does not have a classification level applied - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified blog post or the blog post was not found - The calling user does not have permission to edit the specified blog post when trying to fetch classification level for a draft
     */
    getBlogPostClassificationLevel: (
      id: number,
      query?: {
        /**
         * Status of blog post from which classification level will fetched.
         * @default "current"
         */
        status?: "current" | "draft" | "archived";
      },
      params: RequestParams = {},
    ) =>
      this.request<APIClassificationLevel, void>({
        path: `/blogposts/${id}/classification-level`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific blog post. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to edit the blog post.
     *
     * @tags Classification Level
     * @name PutBlogPostClassificationLevel
     * @summary Update blog post classification level
     * @request PUT:/blogposts/{id}/classification-level
     * @secure
     * @response `204` `void` Returned if the classification level was successfully updated.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified blog post or the blog post was not found
     */
    putBlogPostClassificationLevel: (
      id: number,
      data: {
        /** The ID of the classification level. */
        id: string;
        /** Status of the content. */
        status: "current" | "draft";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/blogposts/${id}/classification-level`,
        method: "PUT",
        body: data,
        secure: true,
        ...params,
      }),

    /**
     * @description Resets the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific blog post for the space [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the blog post.
     *
     * @tags Classification Level
     * @name PostBlogPostClassificationLevel
     * @summary Reset blog post classification level
     * @request POST:/blogposts/{id}/classification-level/reset
     * @secure
     * @response `204` `void` Returned if the classification level was successfully reset.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified blog post or the blog post was not found
     */
    postBlogPostClassificationLevel: (
      id: number,
      data: {
        /** Status of the content. */
        status: "current" | "draft";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/blogposts/${id}/classification-level/reset`,
        method: "POST",
        body: data,
        secure: true,
        ...params,
      }),
  };
  content = {
    /**
     * @description Converts a list of content ids into their associated content types. This is useful for users migrating from v1 to v2 who may have stored just content ids without their associated type. This will return types as they should be used in v2. Notably, this will return `inline-comment` for inline comments and `footer-comment` for footer comments, which is distinct from them both being represented by `comment` in v1. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the requested content. Any content that the user does not have permission to view or does not exist will map to `null` in the response.
     *
     * @tags Content
     * @name ConvertContentIdsToContentTypes
     * @summary Convert content ids to content types
     * @request POST:/content/convert-ids-to-types
     * @secure
     * @response `200` `APIContentIdToContentTypeResponse` Returned if the requested content ids are successfully converted to their content types
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     */
    convertContentIdsToContentTypes: (
      data: {
        /**
         * The content ids to convert. They may be provided as strings or numbers.
         * @maxItems 100
         */
        contentIds: (string | number)[];
      },
      params: RequestParams = {},
    ) =>
      this.request<APIContentIdToContentTypeResponse, void>({
        path: `/content/convert-ids-to-types`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  customContent = {
    /**
 * @description Returns all custom content for a given type. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content, the container of the custom content, and the corresponding space (if different from the container).
 *
 * @tags Custom Content
 * @name GetCustomContentByType
 * @summary Get custom content by type
 * @request GET:/custom-content
 * @secure
 * @response `200` `{
    results?: (APICustomContentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested custom content is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the type of custom content is not found. Note, this is distinct from the type being present, but no instances of the type, which would be a 200 with empty results.
 */
    getCustomContentByType: (
      query: {
        /** The type of custom content being requested. See: https://developer.atlassian.com/cloud/confluence/custom-content/ for additional details on custom content. */
        type: string;
        /**
         * Filter the results based on custom content ids. Multiple custom content ids can be specified as a comma-separated list.
         * @maxItems 250
         */
        id?: number[];
        /**
         * Filter the results based on space ids. Multiple space ids can be specified as a comma-separated list.
         * @maxItems 100
         */
        "space-id"?: number[];
        /** Used to sort the result by a particular field. */
        sort?: APICustomContentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field.
         *
         * Note: If the custom content body type is `storage`, the `storage` and `atlas_doc_format` body formats are able to be returned. If the custom content body type is `raw`, only the `raw` body format is able to be returned.
         */
        "body-format"?: APICustomContentBodyRepresentation;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICustomContentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Creates a new custom content in the given space, page, blogpost or other custom content. Only one of `spaceId`, `pageId`, `blogPostId`, or `customContentId` is required in the request body. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to create custom content in the space.
 *
 * @tags Custom Content
 * @name CreateCustomContent
 * @summary Create custom content
 * @request POST:/custom-content
 * @secure
 * @response `201` `(APICustomContentSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested custom content is created successfully.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the type of custom content is not found.
 */
    createCustomContent: (
      data: {
        /** Type of custom content. */
        type: string;
        /** The status of the custom content. Defaults to `current` when status not provided. */
        status?: "current" | "draft";
        /** ID of the containing space. */
        spaceId?: string;
        /** ID of the containing page. */
        pageId?: string;
        /** ID of the containing Blog Post. */
        blogPostId?: string;
        /** ID of the containing custom content. */
        customContentId?: string;
        /** Title of the custom content. */
        title: string;
        body: APICustomContentBodyWrite | APICustomContentNestedBodyWrite;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APICustomContentSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/custom-content`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific piece of custom content. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content, the container of the custom content, and the corresponding space (if different from the container).
 *
 * @tags Custom Content
 * @name GetCustomContentById
 * @summary Get custom content by id
 * @request GET:/custom-content/{id}
 * @secure
 * @response `200` `(APICustomContentSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested custom content is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested custom content or the custom content was not found.
 */
    getCustomContentById: (
      id: number,
      query?: {
        /**
         * The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field.
         *
         * Note: If the custom content body type is `storage`, the `storage` and `atlas_doc_format` body formats are able to be returned. If the custom content body type is `raw`, only the `raw` body format is able to be returned.
         */
        "body-format"?: APICustomContentBodyRepresentationSingle;
        /** Allows you to retrieve a previously published version. Specify the previous version's number to retrieve its details. */
        version?: number;
        /**
         * Includes labels associated with this custom content in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-labels"?: boolean;
        /**
         * Includes content properties associated with this custom content in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes operations associated with this custom content in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes versions associated with this custom content in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-versions"?: boolean;
        /**
         * Includes the current version associated with this custom content in the response.
         * By default this is included and can be omitted by setting the value to `false`.
         * @default true
         */
        "include-version"?: boolean;
        /**
         * Includes collaborators on the custom content.
         * @default false
         */
        "include-collaborators"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APICustomContentSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/custom-content/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Update a custom content by id. At most one of `spaceId`, `pageId`, `blogPostId`, or `customContentId` is allowed in the request body. Note that if `spaceId` is specified, it must be the same as the `spaceId` used for creating the custom content as moving custom content to a different space is not supported. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to update custom content in the space.
 *
 * @tags Custom Content
 * @name UpdateCustomContent
 * @summary Update custom content
 * @request PUT:/custom-content/{id}
 * @secure
 * @response `200` `(APICustomContentSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested custom content is updated successfully.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the type of custom content is not found.
 */
    updateCustomContent: (
      id: number,
      data: {
        /** Id of custom content. */
        id: string;
        /** Type of custom content. */
        type: string;
        /** The status of the custom content. */
        status: "current";
        /** ID of the containing space (must be the same as the spaceId of the space the custom content was created in). */
        spaceId?: string;
        /** ID of the containing page. */
        pageId?: string;
        /** ID of the containing Blog Post. */
        blogPostId?: string;
        /** ID of the containing custom content. */
        customContentId?: string;
        /** Title of the custom content. */
        title: string;
        body: APICustomContentBodyWrite | APICustomContentNestedBodyWrite;
        version: {
          /**
           * The version number, must be incremented by one.
           * @format int32
           */
          number?: number;
          /** An optional message to be stored with the version. */
          message?: string;
        };
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APICustomContentSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/custom-content/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a custom content by id. Deleting a custom content will either move it to the trash or permanently delete it (purge it), depending on the apiSupport. To permanently delete a **trashed** custom content, the endpoint must be called with the following param `purge=true`. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to delete custom content in the space. Permission to administer the space (if attempting to purge).
     *
     * @tags Custom Content
     * @name DeleteCustomContent
     * @summary Delete custom content
     * @request DELETE:/custom-content/{id}
     * @secure
     * @response `204` `void` Returned if the custom content was deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the custom content is not found.
     */
    deleteCustomContent: (
      id: number,
      query?: {
        /**
         * If attempting to purge the custom content.
         * @default false
         */
        purge?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/custom-content/${id}`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the attachments of specific custom content. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the custom content and its corresponding space.
 *
 * @tags Attachment
 * @name GetCustomContentAttachments
 * @summary Get attachments for custom content
 * @request GET:/custom-content/{id}/attachments
 * @secure
 * @response `200` `{
    results?: (APIAttachmentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested attachments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested custom content or the custom content was not found.
 */
    getCustomContentAttachments: (
      id: number,
      query?: {
        /** Used to sort the result by a particular field. */
        sort?: APIAttachmentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /** Filter the results to attachments based on their status. By default, `current` and `archived` are used. */
        status?: ("current" | "archived" | "trashed")[];
        /** Filters on the mediaType of attachments. Only one may be specified. */
        mediaType?: string;
        /** Filters on the file-name of attachments. Only one may be specified. */
        filename?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 50
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content/${id}/attachments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the comments of the specific custom content. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content and its corresponding containers.
 *
 * @tags Comment
 * @name GetCustomContentComments
 * @summary Get custom content comments
 * @request GET:/custom-content/{id}/footer-comments
 * @secure
 * @response `200` `{
    results?: (APICustomContentCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the custom content comments were successfully retrieved
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the custom content or associated containers.
 */
    getCustomContentComments: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICustomContentCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content/${id}/footer-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the labels for a specific piece of custom content. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content and its corresponding space. Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetCustomContentLabels
 * @summary Get labels for custom content
 * @request GET:/custom-content/{id}/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getCustomContentLabels: (
      id: number,
      query?: {
        /** Filter the results to labels based on their prefix. */
        prefix?: "my" | "team" | "global" | "system";
        /** Used to sort the result by a particular field. */
        sort?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content/${id}/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific custom content. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the custom content and its corresponding space.
     *
     * @tags Operation
     * @name GetCustomContentOperations
     * @summary Get permitted operations for custom content
     * @request GET:/custom-content/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested custom content or the custom content was not found.
     */
    getCustomContentOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/custom-content/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves Content Properties tied to a specified custom content. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content.
 *
 * @tags Content Properties
 * @name GetCustomContentContentProperties
 * @summary Get content properties for custom content
 * @request GET:/custom-content/{custom-content-id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified custom content or the custom content was not found.
 */
    getCustomContentContentProperties: (
      customContentId: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content/${customContentId}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a piece of custom content. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the custom content.
     *
     * @tags Content Properties
     * @name CreateCustomContentProperty
     * @summary Create content property for custom content
     * @request POST:/custom-content/{custom-content-id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified custom content or the custom content was not found.
     */
    createCustomContentProperty: (
      customContentId: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/custom-content/${customContentId}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified custom content. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
     *
     * @tags Content Properties
     * @name GetCustomContentContentPropertiesById
     * @summary Get content property for custom content by id
     * @request GET:/custom-content/{custom-content-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified custom content, the custom content was not found, or the property was not found.
     */
    getCustomContentContentPropertiesById: (
      customContentId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/custom-content/${customContentId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a piece of custom content by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the custom content.
     *
     * @tags Content Properties
     * @name UpdateCustomContentPropertyById
     * @summary Update content property for custom content by id
     * @request PUT:/custom-content/{custom-content-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified custom content or the custom content was not found.
     */
    updateCustomContentPropertyById: (
      customContentId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/custom-content/${customContentId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a piece of custom content by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the custom content.
     *
     * @tags Content Properties
     * @name DeleteCustomContentPropertyById
     * @summary Delete content property for custom content by id
     * @request DELETE:/custom-content/{custom-content-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified custom content or the custom content was not found.
     */
    deleteCustomContentPropertyById: (
      customContentId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/custom-content/${customContentId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the versions of specific custom content. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content and its corresponding page and space.
 *
 * @tags Version
 * @name GetCustomContentVersions
 * @summary Get custom content versions
 * @request GET:/custom-content/{custom-content-id}/versions
 * @secure
 * @response `200` `{
    results?: (APICustomContentVersion)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested custom content versions are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested custom content or the custom content was not found.
 */
    getCustomContentVersions: (
      customContentId: number,
      query?: {
        /**
         * The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field.
         *
         * Note: If the custom content body type is `storage`, the `storage` and `atlas_doc_format` body formats are able to be returned. If the custom content body type is `raw`, only the `raw` body format is able to be returned.
         */
        "body-format"?: APICustomContentBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of versions per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APIVersionSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICustomContentVersion[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content/${customContentId}/versions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves version details for the specified custom content and version number. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
     *
     * @tags Version
     * @name GetCustomContentVersionDetails
     * @summary Get version details for custom content version
     * @request GET:/custom-content/{custom-content-id}/versions/{version-number}
     * @secure
     * @response `200` `APIDetailedVersion` Returned if the requested version details are successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified custom content, the custom content was not found, or the version number does not exist.
     */
    getCustomContentVersionDetails: (
      customContentId: number,
      versionNumber: number,
      params: RequestParams = {},
    ) =>
      this.request<APIDetailedVersion, void>({
        path: `/custom-content/${customContentId}/versions/${versionNumber}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all child custom content for given custom content id. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only custom content that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetChildCustomContent
 * @summary Get child custom content
 * @request GET:/custom-content/{id}/children
 * @secure
 * @response `200` `{
    results?: (APIChildCustomContent)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested child custom content are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getChildCustomContent: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildCustomContent[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/custom-content/${id}/children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  labels = {
    /**
 * @description Returns all labels. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetLabels
 * @summary Get labels
 * @request GET:/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getLabels: (
      query?: {
        /** Filters on label ID. Multiple IDs can be specified as a comma-separated list. */
        "label-id"?: number[];
        /** Filters on label prefix. Multiple IDs can be specified as a comma-separated list. */
        prefix?: string[];
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /** Used to sort the result by a particular field. */
        sort?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the attachments of specified label. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the attachment and its corresponding space.
 *
 * @tags Attachment
 * @name GetLabelAttachments
 * @summary Get attachments for label
 * @request GET:/labels/{id}/attachments
 * @secure
 * @response `200` `{
    results?: (APIAttachmentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested attachments for specified label were successfully fetched.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested label or label was not found.
 */
    getLabelAttachments: (
      id: number,
      query?: {
        /** Used to sort the result by a particular field. */
        sort?: APIAttachmentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/labels/${id}/attachments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the blogposts of specified label. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Blog Post
 * @name GetLabelBlogPosts
 * @summary Get blog posts for label
 * @request GET:/labels/{id}/blogposts
 * @secure
 * @response `200` `{
    results?: (APIBlogPostBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested blog posts for specified label were successfully fetched.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested label or label was not found.
 */
    getLabelBlogPosts: (
      id: number,
      query?: {
        /**
         * Filter the results based on space ids. Multiple space ids can be specified as a comma-separated list.
         * @maxItems 100
         */
        "space-id"?: number[];
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used to sort the result by a particular field. */
        sort?: APIBlogPostSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of blog posts per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIBlogPostBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/labels/${id}/blogposts`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the pages of specified label. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Page
 * @name GetLabelPages
 * @summary Get pages for label
 * @request GET:/labels/{id}/pages
 * @secure
 * @response `200` `{
    results?: (APIPageBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested pages for specified label were successfully fetched.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested label or label was not found.
 */
    getLabelPages: (
      id: number,
      query?: {
        /**
         * Filter the results based on space ids. Multiple space ids can be specified as a comma-separated list.
         * @maxItems 100
         */
        "space-id"?: number[];
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used to sort the result by a particular field. */
        sort?: APIPageSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIPageBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/labels/${id}/pages`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  pages = {
    /**
 * @description Returns all pages. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only pages that the user has permission to view will be returned.
 *
 * @tags Page
 * @name GetPages
 * @summary Get pages
 * @request GET:/pages
 * @secure
 * @response `200` `{
    results?: (APIPageBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested pages are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getPages: (
      query?: {
        /**
         * Filter the results based on page ids. Multiple page ids can be specified as a comma-separated list.
         * @maxItems 250
         */
        id?: number[];
        /**
         * Filter the results based on space ids. Multiple space ids can be specified as a comma-separated list.
         * @maxItems 100
         */
        "space-id"?: number[];
        /** Used to sort the result by a particular field. */
        sort?: APIPageSortOrder;
        /** Filter the results to pages based on their status. By default, `current` and `archived` are used. */
        status?: ("current" | "archived" | "deleted" | "trashed")[];
        /** Filter the results to pages based on their title. */
        title?: string;
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Filter the results to pages based on their subtype. */
        subtype?: "live" | "page";
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIPageBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Creates a page in the space. Pages are created as published by default unless specified as a draft in the status field. If creating a published page, the title must be specified. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space. Permission to create a page in the space.
 *
 * @tags Page
 * @name CreatePage
 * @summary Create page
 * @request POST:/pages
 * @secure
 * @response `200` `(APIPageSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the page was successfully created.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The space does not exist - The user does not have permissions to view the space - The user does not have the needed permissions to create a page in the provided space
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    createPage: (
      data: {
        /** ID of the space. */
        spaceId: string;
        /** The status of the page, published or draft. */
        status?: "current" | "draft";
        /** Title of the page, required if page status is not draft. */
        title?: string;
        /**
         * The parent content ID of the page. If the `root-level` query parameter is set to false and a value is
         * not supplied for this parameter, then the space homepage's ID will be used. If the `root-level` query
         * parameter is set to true, then a value may not be supplied for this parameter.
         */
        parentId?: string;
        body?: APIPageBodyWrite | APIPageNestedBodyWrite;
        /** The subtype of the page. Provide the subtype live to create a live doc or no subtype to create a page. */
        subtype?: "live";
      },
      query?: {
        /**
         * Tag the content as embedded and content will be created in NCS.
         * @default false
         */
        embedded?: boolean;
        /**
         * The page will be private. Only the user who creates this page will have permission to view and edit one.
         * @default false
         */
        private?: boolean;
        /**
         * The page will be created at the root level of the space (outside the space homepage tree). If true, then a
         * value may not be supplied for the `parentId` body parameter.
         * @default false
         */
        "root-level"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIPageSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/pages`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page and its corresponding space.
 *
 * @tags Page
 * @name GetPageById
 * @summary Get page by id
 * @request GET:/pages/{id}
 * @secure
 * @response `200` `(APIPageSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested page is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageById: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentationSingle;
        /**
         * Retrieve the draft version of this page.
         * @default false
         */
        "get-draft"?: boolean;
        /** Filter the page being retrieved by its status. */
        status?: (
          | "current"
          | "archived"
          | "trashed"
          | "deleted"
          | "historical"
          | "draft"
        )[];
        /** Allows you to retrieve a previously published version. Specify the previous version's number to retrieve its details. */
        version?: number;
        /**
         * Includes labels associated with this page in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-labels"?: boolean;
        /**
         * Includes content properties associated with this page in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes operations associated with this page in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes likes associated with this page in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-likes"?: boolean;
        /**
         * Includes versions associated with this page in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-versions"?: boolean;
        /**
         * Includes the current version associated with this page in the response.
         * By default this is included and can be omitted by setting the value to `false`.
         * @default true
         */
        "include-version"?: boolean;
        /**
         * Includes whether this page has been favorited by the current user.
         * @default false
         */
        "include-favorited-by-current-user-status"?: boolean;
        /**
         * Includes web resources that can be used to render page content on a client.
         * @default false
         */
        "include-webresources"?: boolean;
        /**
         * Includes collaborators on the page.
         * @default false
         */
        "include-collaborators"?: boolean;
        /**
         * Includes direct children of the page, as defined in the `ChildrenResponse` object.
         * @default false
         */
        "include-direct-children"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIPageSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/pages/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Update a page by id. When the "current" version is updated, the provided body content is considered as the latest version. This latest body content will be attempted to be merged into the draft version through a content reconciliation algorithm. If two versions are significantly diverged, the latest provided content may entirely override what was previously in the draft. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page and its corresponding space. Permission to update pages in the space.
 *
 * @tags Page
 * @name UpdatePage
 * @summary Update page
 * @request PUT:/pages/{id}
 * @secure
 * @response `200` `(APIPageSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested page is successfully updated.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The provided page does not exist - The user does not have permissions to view the page - The user does not have the needed permissions to update a page in the space - The user provides a parentId for a page that does not exist or they do not have permission to view - There are no spaces associated with the given spaceId
 */
    updatePage: (
      id: number,
      data: {
        /** Id of the page. */
        id: string;
        /**
         * The updated status of the page.
         *
         * Note, if you change the status of a page from 'current' to 'draft' and it has an existing draft, the existing draft will be deleted in favor of the updated draft.
         * Additionally, this endpoint can be used to restore a 'trashed' or 'deleted' page to 'current' status. For restoration, page contents will not be updated and only the page status will be changed.
         */
        status: "current" | "draft";
        /** Title of the page. */
        title: string;
        /**
         * ID of the containing space.
         *
         * This currently **does not support moving the page to a different space**.
         * @format string
         */
        spaceId?: any;
        /**
         * ID of the parent content.
         *
         * This allows the page to be moved under a different parent within the same space.
         * @format string
         */
        parentId?: any;
        /**
         * Account ID of the page owner.
         *
         * This allows page ownership to be transferred to another user.
         * @format string
         */
        ownerId?: any;
        body: APIPageBodyWrite | APIPageNestedBodyWrite;
        version: {
          /**
           * The new version of the updated page.
           * Set this to the current version number plus one, unless you are updating the status to 'draft' which requires a version number of 1.
           *
           * If you don't know the current version number, use Get page by id.
           * @format int32
           */
          number?: number;
          /** An optional message to be stored with the version. */
          message?: string;
        };
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIPageSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/pages/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a page by id. By default this will delete pages that are non-drafts. To delete a page that is a draft, the endpoint must be called on a draft with the following param `draft=true`. Discarded drafts are not sent to the trash and are permanently deleted. Deleting a page moves the page to the trash, where it can be restored later. To permanently delete a page (or "purge" it), the endpoint must be called on a **trashed** page with the following param `purge=true`. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page and its corresponding space. Permission to delete pages in the space. Permission to administer the space (if attempting to purge).
     *
     * @tags Page
     * @name DeletePage
     * @summary Delete page
     * @request DELETE:/pages/{id}
     * @secure
     * @response `204` `void` Returned if the page was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided page does not exist - The user does not have permissions to view the page - The user does not have the needed permissions to delete a page in the space
     */
    deletePage: (
      id: number,
      query?: {
        /**
         * If attempting to purge the page.
         * @default false
         */
        purge?: boolean;
        /**
         * If attempting to delete a page that is a draft.
         * @default false
         */
        draft?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/pages/${id}`,
        method: "DELETE",
        query: query,
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the attachments of specific page. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Attachment
 * @name GetPageAttachments
 * @summary Get attachments for page
 * @request GET:/pages/{id}/attachments
 * @secure
 * @response `200` `{
    results?: (APIAttachmentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested attachments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageAttachments: (
      id: number,
      query?: {
        /** Used to sort the result by a particular field. */
        sort?: APIAttachmentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /** Filter the results to attachments based on their status. By default, `current` and `archived` are used. */
        status?: ("current" | "archived" | "trashed")[];
        /** Filters on the mediaType of attachments. Only one may be specified. */
        mediaType?: string;
        /** Filters on the file-name of attachments. Only one may be specified. */
        filename?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 50
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAttachmentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/attachments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all custom content for a given type within a given page. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content, the container of the custom content (page), and the corresponding space.
 *
 * @tags Custom Content
 * @name GetCustomContentByTypeInPage
 * @summary Get custom content by type in page
 * @request GET:/pages/{id}/custom-content
 * @secure
 * @response `200` `{
    results?: (APICustomContentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested custom content is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the given page is not found. Returned if the type of custom content is not found. Note, this is distinct from the type being present, but no instances of the type, which would be a 200 with empty results.
 */
    getCustomContentByTypeInPage: (
      id: number,
      query: {
        /** The type of custom content being requested. See: https://developer.atlassian.com/cloud/confluence/custom-content/ for additional details on custom content. */
        type: string;
        /** Used to sort the result by a particular field. */
        sort?: APICustomContentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field.
         *
         * Note: If the custom content body type is `storage`, the `storage` and `atlas_doc_format` body formats are able to be returned. If the custom content body type is `raw`, only the `raw` body format is able to be returned.
         */
        "body-format"?: APICustomContentBodyRepresentation;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICustomContentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/custom-content`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the labels of specific page. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space. Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetPageLabels
 * @summary Get labels for page
 * @request GET:/pages/{id}/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageLabels: (
      id: number,
      query?: {
        /** Filter the results to labels based on their prefix. */
        prefix?: "my" | "team" | "global" | "system";
        /** Used to sort the result by a particular field. */
        sort?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the count of likes of specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Like
 * @name GetPageLikeCount
 * @summary Get like count for page
 * @request GET:/pages/{id}/likes/count
 * @secure
 * @response `200` `{
  \**
   * The count number
   * @format int64
   *\
    count?: number,

}` Returned if the requested count is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageLikeCount: (id: number, params: RequestParams = {}) =>
      this.request<
        {
          /**
           * The count number
           * @format int64
           */
          count?: number;
        },
        void
      >({
        path: `/pages/${id}/likes/count`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the account IDs of likes of specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Like
 * @name GetPageLikeUsers
 * @summary Get account IDs of likes for page
 * @request GET:/pages/{id}/likes/users
 * @secure
 * @response `200` `{
    results?: (APILike)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested account IDs are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageLikeUsers: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of account IDs per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 0
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILike[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/likes/users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the page and its corresponding space.
     *
     * @tags Operation
     * @name GetPageOperations
     * @summary Get permitted operations for page
     * @request GET:/pages/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested page or the page was not found.
     */
    getPageOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/pages/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves Content Properties tied to a specified page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
 *
 * @tags Content Properties
 * @name GetPageContentProperties
 * @summary Get content properties for page
 * @request GET:/pages/{page-id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
 */
    getPageContentProperties: (
      pageId: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${pageId}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the page.
     *
     * @tags Content Properties
     * @name CreatePageProperty
     * @summary Create content property for page
     * @request POST:/pages/{page-id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
     */
    createPageProperty: (
      pageId: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/pages/${pageId}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
     *
     * @tags Content Properties
     * @name GetPageContentPropertiesById
     * @summary Get content property for page by id
     * @request GET:/pages/{page-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page, the page was not found, or the property was not found.
     */
    getPageContentPropertiesById: (
      pageId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/pages/${pageId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a page by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page.
     *
     * @tags Content Properties
     * @name UpdatePagePropertyById
     * @summary Update content property for page by id
     * @request PUT:/pages/{page-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
     */
    updatePagePropertyById: (
      pageId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/pages/${pageId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a page by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the page.
     *
     * @tags Content Properties
     * @name DeletePagePropertyById
     * @summary Delete content property for page by id
     * @request DELETE:/pages/{page-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
     */
    deletePagePropertyById: (
      pageId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/pages/${pageId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Redacts sensitive content in a Confluence page by replacing specified text ranges with redaction markers. Each redaction in the response includes a unique UUID for restoration (except code block redactions). The response metadata items maintain the same order as the input redaction pointers, and completely overlapping redactions are merged into a single redaction with one UUID. **Note**: This endpoint requires **Atlassian Guard Premium**.
     *
     * @tags Redactions
     * @name PostRedactPage
     * @summary Redact Content in a Confluence Page
     * @request POST:/pages/{id}/redact
     * @secure
     * @response `202` `APIRedactionResponse` Redaction Accepted. The response contains details about the redactions that were applied.
     * @response `400` `void` Invalid request. This can be thrown if - createdAt field is out of date - JSON pointers are invalid
     */
    postRedactPage: (
      id: number,
      data: {
        /**
         * Timestamp when the content was last updated.
         * @format date-time
         */
        createdAt: string;
        /** Whether to clean up previous versions containing the redaction. When true, historical versions of the content that contain the redacted text will be squashed. */
        cleanHistory: boolean;
        body?: {
          redactions?: APIRedaction[];
        };
        title?: {
          redactions?: APIRedaction[];
        };
      },
      params: RequestParams = {},
    ) =>
      this.request<APIRedactionResponse, void>({
        path: `/pages/${id}/redact`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Updates the title of a specified page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page and its corresponding space. Permission to update pages in the space.
 *
 * @tags Page
 * @name UpdatePageTitle
 * @summary Update page title
 * @request PUT:/pages/{id}/title
 * @secure
 * @response `200` `(APIPageSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested page is successfully updated.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The provided page does not exist - The user does not have permissions to view the page - The user does not have the needed permissions to update a page in the space - The user provides a parentId for a page that does not exist or they do not have permission to view - There are no spaces associated with the given spaceId
 */
    updatePageTitle: (
      id: number,
      data: {
        /** The status of the page, current or draft. */
        status: "current" | "draft";
        /** The updated title for the page */
        title: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIPageSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/pages/${id}/title`,
        method: "PUT",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the versions of specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page and its corresponding space.
 *
 * @tags Version
 * @name GetPageVersions
 * @summary Get page versions
 * @request GET:/pages/{id}/versions
 * @secure
 * @response `200` `{
    results?: (APIPageVersion)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested page versions are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageVersions: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of versions per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APIVersionSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIPageVersion[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/versions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves version details for the specified page and version number. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the page.
     *
     * @tags Version
     * @name GetPageVersionDetails
     * @summary Get version details for page version
     * @request GET:/pages/{page-id}/versions/{version-number}
     * @secure
     * @response `200` `APIDetailedVersion` Returned if the requested version details are successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page, the page was not found, or the version number does not exist.
     */
    getPageVersionDetails: (
      pageId: number,
      versionNumber: number,
      params: RequestParams = {},
    ) =>
      this.request<APIDetailedVersion, void>({
        path: `/pages/${pageId}/versions/${versionNumber}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the root footer comments of specific page. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Comment
 * @name GetPageFooterComments
 * @summary Get footer comments for page
 * @request GET:/pages/{id}/footer-comments
 * @secure
 * @response `200` `{
    results?: (APIPageCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested footer comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageFooterComments: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Filter the footer comment being retrieved by its status. */
        status?: (
          | "current"
          | "archived"
          | "trashed"
          | "deleted"
          | "historical"
          | "draft"
        )[];
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of footer comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIPageCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/footer-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the root inline comments of specific page. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Comment
 * @name GetPageInlineComments
 * @summary Get inline comments for page
 * @request GET:/pages/{id}/inline-comments
 * @secure
 * @response `200` `{
    results?: (APIPageInlineCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested inline comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested page or the page was not found.
 */
    getPageInlineComments: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Filter the inline comment being retrieved by its status. */
        status?: (
          | "current"
          | "archived"
          | "trashed"
          | "deleted"
          | "historical"
          | "draft"
        )[];
        /** Filter the inline comment being retrieved by its resolution status. */
        "resolution-status"?: ("resolved" | "open" | "dangling" | "reopened")[];
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of inline comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIPageInlineCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/inline-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all child pages for given page id. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only pages that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetChildPages
 * @summary Get child pages
 * @request GET:/pages/{id}/children
 * @deprecated
 * @secure
 * @response `200` `{
    results?: (APIChildPage)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested child pages are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getChildPages: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildPage[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all children for given page id in the content tree. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only content that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetPageDirectChildren
 * @summary Get direct children of a page
 * @request GET:/pages/{id}/direct-children
 * @secure
 * @response `200` `{
    results?: (APIChildrenResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested children are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
 */
    getPageDirectChildren: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of items per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildrenResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/direct-children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all ancestors for a given page by ID in top-to-bottom order (that is, the highest ancestor is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the ID of first ancestor in the response payload. This endpoint returns minimal information about each ancestor. To fetch more details, use a related endpoint, such as [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission).
 *
 * @tags Ancestors
 * @name GetPageAncestors
 * @summary Get all ancestors of page
 * @request GET:/pages/{id}/ancestors
 * @secure
 * @response `200` `{
    results?: (APIAncestor)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested ancestors are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
 */
    getPageAncestors: (
      id: number,
      query?: {
        /**
         * Maximum number of pages per result to return. If more results exist, call this endpoint with the highest ancestor's ID to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAncestor[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/ancestors`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns descendants in the content tree for a given page by ID in top-to-bottom order (that is, the highest descendant is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the cursor in the response payload. There is also a `depth` parameter specifying depth of descendants to be fetched. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each descendant. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the page and its corresponding space
 *
 * @tags Descendants
 * @name GetPageDescendants
 * @summary Get descendants of page
 * @request GET:/pages/{id}/descendants
 * @secure
 * @response `200` `{
    results?: (APIDescendantsResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested descendants are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
 */
    getPageDescendants: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the cursor to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * Maximum depth of descendants to return. If more results are required, use the endpoint corresponding to the content type of the deepest descendant to fetch more descendants.
         * @format int32
         * @min 1
         * @max 5
         * @default 2
         */
        depth?: number;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIDescendantsResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/pages/${id}/descendants`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the page. 'Permission to edit the page is required if trying to view classification level for a draft.
     *
     * @tags Classification Level
     * @name GetPageClassificationLevel
     * @summary Get page classification level
     * @request GET:/pages/{id}/classification-level
     * @secure
     * @response `200` `APIClassificationLevel` Returned if the requested classification level for a page is returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Page does not have a classification level applied - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified page or the page was not found - The calling user does not have permission to edit the specified page when trying to fetch classification level for a draft
     */
    getPageClassificationLevel: (
      id: number,
      query?: {
        /**
         * Status of page from which classification level will fetched.
         * @default "current"
         */
        status?: "current" | "draft" | "archived";
      },
      params: RequestParams = {},
    ) =>
      this.request<APIClassificationLevel, void>({
        path: `/pages/${id}/classification-level`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific page. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to edit the page.
     *
     * @tags Classification Level
     * @name PutPageClassificationLevel
     * @summary Update page classification level
     * @request PUT:/pages/{id}/classification-level
     * @secure
     * @response `204` `void` Returned if the classification level was successfully updated.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified page or the page was not found
     */
    putPageClassificationLevel: (
      id: number,
      data: {
        /** The ID of the classification level. */
        id: string;
        /** Status of the content. */
        status: "current" | "draft";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/pages/${id}/classification-level`,
        method: "PUT",
        body: data,
        secure: true,
        ...params,
      }),

    /**
     * @description Resets the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific page for the space [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the page.
     *
     * @tags Classification Level
     * @name PostPageClassificationLevel
     * @summary Reset page classification level
     * @request POST:/pages/{id}/classification-level/reset
     * @secure
     * @response `204` `void` Returned if the classification level was successfully reset.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified page or the page was not found
     */
    postPageClassificationLevel: (
      id: number,
      data: {
        /** Status of the content. */
        status: "current" | "draft";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/pages/${id}/classification-level/reset`,
        method: "POST",
        body: data,
        secure: true,
        ...params,
      }),
  };
  whiteboards = {
    /**
 * @description Creates a whiteboard in the space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space. Permission to create a whiteboard in the space.
 *
 * @tags Whiteboard
 * @name CreateWhiteboard
 * @summary Create whiteboard
 * @request POST:/whiteboards
 * @secure
 * @response `200` `(APIWhiteboardSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the whiteboard was successfully created.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The space does not exist - The user does not have permissions to view the space - The user does not have the needed permissions to create a whiteboard in the provided space
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    createWhiteboard: (
      data: {
        /** ID of the space. */
        spaceId: string;
        /** Title of the whiteboard. */
        title?: string;
        /** The parent content ID of the whiteboard. */
        parentId?: string;
        /** Providing a template key will add that template to the new whiteboard. */
        templateKey?:
          | "2x2-prioritization"
          | "4ls-retro"
          | "annual-calendar"
          | "brainwriting"
          | "concept-map"
          | "crazy-8s"
          | "daily-sync"
          | "disruptive-brainstorm"
          | "dot-voting"
          | "elevator-pitch"
          | "flow-chart"
          | "gap-analysis"
          | "ice-breakers"
          | "incident-postmortem"
          | "journey-mapping-kit"
          | "kanban-board"
          | "lean-coffee"
          | "network-of-teams"
          | "org-chart"
          | "pi-planning"
          | "prioritization"
          | "prioritization-experiment"
          | "product-roadmap"
          | "product-vision-board"
          | "rice"
          | "sailboat-retro"
          | "service-blueprint"
          | "simple-retrospective"
          | "sprint-planning"
          | "sticky-note-pack"
          | "swimlanes"
          | "team-formation-guide"
          | "timeline"
          | "timeline-workflow"
          | "user-story-map"
          | "workflow"
          | "vision-board"
          | "venn-diagram"
          | "storyboard"
          | "action-plan"
          | "root-cause-analysis"
          | "executive-summary"
          | "stakeholder-mapping"
          | "annual-calendar-2025-2026"
          | "health-monitor"
          | "okr-planning"
          | "swot-analysis"
          | "poker-planning"
          | "fishbone-diagram"
          | "risk-assessment"
          | "bounded-context"
          | "hopes-and-fears"
          | "swimlane-vertical";
        /** If templateKey is provided, locale will decide which language the template will be created with. If locale is omitted, the user's locale will be used. */
        locale?:
          | "de-DE"
          | "cs-CZ"
          | "ko-KR"
          | "fr-FR"
          | "it-IT"
          | "ja-JP"
          | "nl-NL"
          | "nb-NO"
          | "da-DK"
          | "sv-SE"
          | "fi-FI"
          | "ru-RU"
          | "pl-PL"
          | "tr-TR"
          | "hu-HU"
          | "en-GB"
          | "en-US"
          | "pt-BR"
          | "zh-CN"
          | "zh-TW"
          | "es-ES";
      },
      query?: {
        /**
         * The whiteboard will be private. Only the user who creates this whiteboard will have permission to view and edit one.
         * @default false
         */
        private?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIWhiteboardSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/whiteboards`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard and its corresponding space.
 *
 * @tags Whiteboard
 * @name GetWhiteboardById
 * @summary Get whiteboard by id
 * @request GET:/whiteboards/{id}
 * @secure
 * @response `200` `(APIWhiteboardSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested whiteboard is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested whiteboard or the whiteboard was not found.
 */
    getWhiteboardById: (
      id: number,
      query?: {
        /**
         * Includes collaborators on the whiteboard.
         * @default false
         */
        "include-collaborators"?: boolean;
        /**
         * Includes direct children of the whiteboard, as defined in the `ChildrenResponse` object.
         * @default false
         */
        "include-direct-children"?: boolean;
        /**
         * Includes operations associated with this whiteboard in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes content properties associated with this whiteboard in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIWhiteboardSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/whiteboards/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a whiteboard by id. Deleting a whiteboard moves the whiteboard to the trash, where it can be restored later **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard and its corresponding space. Permission to delete whiteboards in the space.
     *
     * @tags Whiteboard
     * @name DeleteWhiteboard
     * @summary Delete whiteboard
     * @request DELETE:/whiteboards/{id}
     * @secure
     * @response `204` `void` Returned if the whiteboard was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided whiteboard does not exist - The user does not have permissions to view the whiteboard - The user does not have the needed permissions to delete a whiteboard in the space
     */
    deleteWhiteboard: (id: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/whiteboards/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Retrieves Content Properties tied to a specified whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard.
 *
 * @tags Content Properties
 * @name GetWhiteboardContentProperties
 * @summary Get content properties for whiteboard
 * @request GET:/whiteboards/{id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard or the whiteboard was not found.
 */
    getWhiteboardContentProperties: (
      id: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/whiteboards/${id}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the whiteboard.
     *
     * @tags Content Properties
     * @name CreateWhiteboardProperty
     * @summary Create content property for whiteboard
     * @request POST:/whiteboards/{id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard or the whiteboard was not found.
     */
    createWhiteboardProperty: (
      id: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/whiteboards/${id}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard.
     *
     * @tags Content Properties
     * @name GetWhiteboardContentPropertiesById
     * @summary Get content property for whiteboard by id
     * @request GET:/whiteboards/{whiteboard-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard, the whiteboard was not found, or the property was not found.
     */
    getWhiteboardContentPropertiesById: (
      whiteboardId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/whiteboards/${whiteboardId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a whiteboard by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard.
     *
     * @tags Content Properties
     * @name UpdateWhiteboardPropertyById
     * @summary Update content property for whiteboard by id
     * @request PUT:/whiteboards/{whiteboard-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard or the whiteboard was not found.
     */
    updateWhiteboardPropertyById: (
      whiteboardId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/whiteboards/${whiteboardId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a whiteboard by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the whiteboard.
     *
     * @tags Content Properties
     * @name DeleteWhiteboardPropertyById
     * @summary Delete content property for whiteboard by id
     * @request DELETE:/whiteboards/{whiteboard-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard or the whiteboard was not found.
     */
    deleteWhiteboardPropertyById: (
      whiteboardId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/whiteboards/${whiteboardId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the whiteboard and its corresponding space.
     *
     * @tags Operation
     * @name GetWhiteboardOperations
     * @summary Get permitted operations for a whiteboard
     * @request GET:/whiteboards/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the requested whiteboard or the whiteboard was not found.
     */
    getWhiteboardOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/whiteboards/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all children for given whiteboard id in the content tree. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only content that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetWhiteboardDirectChildren
 * @summary Get direct children of a whiteboard
 * @request GET:/whiteboards/{id}/direct-children
 * @secure
 * @response `200` `{
    results?: (APIChildrenResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested children are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getWhiteboardDirectChildren: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of items per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildrenResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/whiteboards/${id}/direct-children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns descendants in the content tree for a given whiteboard by ID in top-to-bottom order (that is, the highest descendant is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the cursor in the response payload. There is also a `depth` parameter specifying depth of descendants to be fetched. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each descendant. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the whiteboard and its corresponding space
 *
 * @tags Descendants
 * @name GetWhiteboardDescendants
 * @summary Get descendants of a whiteboard
 * @request GET:/whiteboards/{id}/descendants
 * @secure
 * @response `200` `{
    results?: (APIDescendantsResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested descendants are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard or the whiteboard was not found. content: { }
 */
    getWhiteboardDescendants: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the cursor to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * Maximum depth of descendants to return. If more results are required, use the endpoint corresponding to the content type of the deepest descendant to fetch more descendants.
         * @format int32
         * @min 1
         * @max 5
         * @default 2
         */
        depth?: number;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIDescendantsResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/whiteboards/${id}/descendants`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all ancestors for a given whiteboard by ID in top-to-bottom order (that is, the highest ancestor is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the ID of first ancestor in the response payload. This endpoint returns minimal information about each ancestor. To fetch more details, use a related endpoint, such as [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the whiteboard and its corresponding space
 *
 * @tags Ancestors
 * @name GetWhiteboardAncestors
 * @summary Get all ancestors of whiteboard
 * @request GET:/whiteboards/{id}/ancestors
 * @secure
 * @response `200` `{
    results?: (APIAncestor)[],

}` Returned if the requested ancestors are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified whiteboard or the whiteboard was not found.
 */
    getWhiteboardAncestors: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the highest ancestor's ID to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAncestor[];
        },
        void
      >({
        path: `/whiteboards/${id}/ancestors`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the whiteboard.
     *
     * @tags Classification Level
     * @name GetWhiteboardClassificationLevel
     * @summary Get whiteboard classification level
     * @request GET:/whiteboards/{id}/classification-level
     * @secure
     * @response `200` `APIClassificationLevel` Returned if the requested classification level for a whiteboard is returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Whiteboard does not have a classification level applied - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified whiteboard, or the whiteboard was not found
     */
    getWhiteboardClassificationLevel: (
      id: number,
      params: RequestParams = {},
    ) =>
      this.request<APIClassificationLevel, void>({
        path: `/whiteboards/${id}/classification-level`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific whiteboard. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to edit the whiteboard.
     *
     * @tags Classification Level
     * @name PutWhiteboardClassificationLevel
     * @summary Update whiteboard classification level
     * @request PUT:/whiteboards/{id}/classification-level
     * @secure
     * @response `204` `void` Returned if the classification level was successfully updated.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified whiteboard - The whiteboard or classification level was not found
     */
    putWhiteboardClassificationLevel: (
      id: number,
      data: {
        /** The ID of the classification level. */
        id: string;
        /** Status of the content. */
        status: "current";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/whiteboards/${id}/classification-level`,
        method: "PUT",
        body: data,
        secure: true,
        ...params,
      }),

    /**
     * @description Resets the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific whiteboard for the space [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the whiteboard.
     *
     * @tags Classification Level
     * @name PostWhiteboardClassificationLevel
     * @summary Reset whiteboard classification level
     * @request POST:/whiteboards/{id}/classification-level/reset
     * @secure
     * @response `204` `void` Returned if the classification level was successfully reset.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified whiteboard, or the whiteboard was not found
     */
    postWhiteboardClassificationLevel: (
      id: number,
      data: {
        /** Status of the content. */
        status: "current";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/whiteboards/${id}/classification-level/reset`,
        method: "POST",
        body: data,
        secure: true,
        ...params,
      }),
  };
  databases = {
    /**
 * @description Creates a database in the space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space. Permission to create a database in the space.
 *
 * @tags Database
 * @name CreateDatabase
 * @summary Create database
 * @request POST:/databases
 * @secure
 * @response `200` `(APIDatabaseSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the database was successfully created.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The space does not exist - The user does not have permissions to view the space - The user does not have the needed permissions to create a database in the provided space
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    createDatabase: (
      data: {
        /** ID of the space. */
        spaceId: string;
        /** Title of the database. */
        title?: string;
        /** The parent content ID of the database. */
        parentId?: string;
      },
      query?: {
        /**
         * The database will be private. Only the user who creates this database will have permission to view and edit one.
         * @default false
         */
        private?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIDatabaseSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/databases`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its corresponding space.
 *
 * @tags Database
 * @name GetDatabaseById
 * @summary Get database by id
 * @request GET:/databases/{id}
 * @secure
 * @response `200` `(APIDatabaseSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested database is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested database or the database was not found.
 */
    getDatabaseById: (
      id: number,
      query?: {
        /**
         * Includes collaborators on the database.
         * @default false
         */
        "include-collaborators"?: boolean;
        /**
         * Includes direct children of the database, as defined in the `ChildrenResponse` object.
         * @default false
         */
        "include-direct-children"?: boolean;
        /**
         * Includes operations associated with this database in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes content properties associated with this database in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIDatabaseSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/databases/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a database by id. Deleting a database moves the database to the trash, where it can be restored later **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its corresponding space. Permission to delete databases in the space.
     *
     * @tags Database
     * @name DeleteDatabase
     * @summary Delete database
     * @request DELETE:/databases/{id}
     * @secure
     * @response `204` `void` Returned if the database was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided database does not exist - The user does not have permissions to view the database - The user does not have the needed permissions to delete a database in the space
     */
    deleteDatabase: (id: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/databases/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Retrieves Content Properties tied to a specified database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database.
 *
 * @tags Content Properties
 * @name GetDatabaseContentProperties
 * @summary Get content properties for database
 * @request GET:/databases/{id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
 */
    getDatabaseContentProperties: (
      id: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/databases/${id}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the database.
     *
     * @tags Content Properties
     * @name CreateDatabaseProperty
     * @summary Create content property for database
     * @request POST:/databases/{id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
     */
    createDatabaseProperty: (
      id: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/databases/${id}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database.
     *
     * @tags Content Properties
     * @name GetDatabaseContentPropertiesById
     * @summary Get content property for database by id
     * @request GET:/databases/{database-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified database, the database was not found, or the property was not found.
     */
    getDatabaseContentPropertiesById: (
      databaseId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/databases/${databaseId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a database by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database.
     *
     * @tags Content Properties
     * @name UpdateDatabasePropertyById
     * @summary Update content property for database by id
     * @request PUT:/databases/{database-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
     */
    updateDatabasePropertyById: (
      databaseId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/databases/${databaseId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a database by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the database.
     *
     * @tags Content Properties
     * @name DeleteDatabasePropertyById
     * @summary Delete content property for database by id
     * @request DELETE:/databases/{database-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
     */
    deleteDatabasePropertyById: (
      databaseId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/databases/${databaseId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the database and its corresponding space.
     *
     * @tags Operation
     * @name GetDatabaseOperations
     * @summary Get permitted operations for a database
     * @request GET:/databases/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the requested database or the database was not found.
     */
    getDatabaseOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/databases/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all children for given database id in the content tree. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only content that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetDatabaseDirectChildren
 * @summary Get direct children of a database
 * @request GET:/databases/{id}/direct-children
 * @secure
 * @response `200` `{
    results?: (APIChildrenResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested children are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
 */
    getDatabaseDirectChildren: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of items per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildrenResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/databases/${id}/direct-children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns descendants in the content tree for a given database by ID in top-to-bottom order (that is, the highest descendant is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the cursor in the response payload. There is also a `depth` parameter specifying depth of descendants to be fetched. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each descendant. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the database and its corresponding space
 *
 * @tags Descendants
 * @name GetDatabaseDescendants
 * @summary Get descendants of a database
 * @request GET:/databases/{id}/descendants
 * @secure
 * @response `200` `{
    results?: (APIDescendantsResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested descendants are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
 */
    getDatabaseDescendants: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the cursor to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * Maximum depth of descendants to return. If more results are required, use the endpoint corresponding to the content type of the deepest descendant to fetch more descendants.
         * @format int32
         * @min 1
         * @max 5
         * @default 2
         */
        depth?: number;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIDescendantsResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/databases/${id}/descendants`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all ancestors for a given database by ID in top-to-bottom order (that is, the highest ancestor is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the ID of first ancestor in the response payload. This endpoint returns minimal information about each ancestor. To fetch more details, use a related endpoint, such as [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the database and its corresponding space
 *
 * @tags Ancestors
 * @name GetDatabaseAncestors
 * @summary Get all ancestors of database
 * @request GET:/databases/{id}/ancestors
 * @secure
 * @response `200` `{
    results?: (APIAncestor)[],

}` Returned if the requested ancestors are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified database or the database was not found.
 */
    getDatabaseAncestors: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the highest ancestor's ID to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAncestor[];
        },
        void
      >({
        path: `/databases/${id}/ancestors`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the database.
     *
     * @tags Classification Level
     * @name GetDatabaseClassificationLevel
     * @summary Get database classification level
     * @request GET:/databases/{id}/classification-level
     * @secure
     * @response `200` `APIClassificationLevel` Returned if the requested classification level for a database is returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Database does not have a classification level applied - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified database, or the database was not found
     */
    getDatabaseClassificationLevel: (id: number, params: RequestParams = {}) =>
      this.request<APIClassificationLevel, void>({
        path: `/databases/${id}/classification-level`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific database. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to edit the database.
     *
     * @tags Classification Level
     * @name PutDatabaseClassificationLevel
     * @summary Update database classification level
     * @request PUT:/databases/{id}/classification-level
     * @secure
     * @response `204` `void` Returned if the classification level was successfully updated.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified database - The database or the classification level was not found
     */
    putDatabaseClassificationLevel: (
      id: number,
      data: {
        /** The ID of the classification level. */
        id: string;
        /** Status of the content. */
        status: "current";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/databases/${id}/classification-level`,
        method: "PUT",
        body: data,
        secure: true,
        ...params,
      }),

    /**
     * @description Resets the [classification level](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) for a specific database for the space [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the database.
     *
     * @tags Classification Level
     * @name PostDatabaseClassificationLevel
     * @summary Reset database classification level
     * @request POST:/databases/{id}/classification-level/reset
     * @secure
     * @response `204` `void` Returned if the classification level was successfully reset.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to edit the specified database, or the database was not found
     */
    postDatabaseClassificationLevel: (
      id: number,
      data: {
        /** Status of the content. */
        status: "current";
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/databases/${id}/classification-level/reset`,
        method: "POST",
        body: data,
        secure: true,
        ...params,
      }),
  };
  embeds = {
    /**
 * @description Creates a Smart Link in the content tree in the space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space. Permission to create a Smart Link in the content tree in the space.
 *
 * @tags Smart Link
 * @name CreateSmartLink
 * @summary Create Smart Link in the content tree
 * @request POST:/embeds
 * @secure
 * @response `200` `(APISmartLinkSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the Smart Link was successfully created in the content tree.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The space does not exist - The user does not have permissions to view the space - The user does not have the needed permissions to create a Smart Link in the content tree in the provided space
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    createSmartLink: (
      data: {
        /** ID of the space. */
        spaceId: string;
        /** Title of the Smart Link in the content tree. */
        title?: string;
        /** The parent content ID of the Smart Link in the content tree. */
        parentId?: string;
        /** The URL that the Smart Link in the content tree should be populated with. */
        embedUrl?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APISmartLinkSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/embeds`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific Smart Link in the content tree. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the content tree and its corresponding space.
 *
 * @tags Smart Link
 * @name GetSmartLinkById
 * @summary Get Smart Link in the content tree by id
 * @request GET:/embeds/{id}
 * @secure
 * @response `200` `(APISmartLinkSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested Smart Link in the content tree is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested Smart Link in the content tree or the Smart Link was not found.
 */
    getSmartLinkById: (
      id: number,
      query?: {
        /**
         * Includes collaborators on the Smart Link.
         * @default false
         */
        "include-collaborators"?: boolean;
        /**
         * Includes direct children of the Smart Link, as defined in the `ChildrenResponse` object.
         * @default false
         */
        "include-direct-children"?: boolean;
        /**
         * Includes operations associated with this Smart Link in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes content properties associated with this Smart Link in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APISmartLinkSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/embeds/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a Smart Link in the content tree by id. Deleting a Smart Link in the content tree moves the Smart Link to the trash, where it can be restored later **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the content tree and its corresponding space. Permission to delete Smart Links in the content tree in the space.
     *
     * @tags Smart Link
     * @name DeleteSmartLink
     * @summary Delete Smart Link in the content tree
     * @request DELETE:/embeds/{id}
     * @secure
     * @response `204` `void` Returned if the Smart Link in the content tree was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided Smart Link in the content tree does not exist - The user does not have permissions to view the Smart Link in the content tree - The user does not have the needed permissions to delete a Smart Link in the content tree in the space
     */
    deleteSmartLink: (id: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/embeds/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Retrieves Content Properties tied to a specified Smart Link in the content tree. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the content tree.
 *
 * @tags Content Properties
 * @name GetSmartLinkContentProperties
 * @summary Get content properties for Smart Link in the content tree
 * @request GET:/embeds/{id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified Smart Link in the content tree or the Smart Link was not found.
 */
    getSmartLinkContentProperties: (
      id: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of Smart Links per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/embeds/${id}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a Smart Link in the content tree. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the Smart Link in the content tree.
     *
     * @tags Content Properties
     * @name CreateSmartLinkProperty
     * @summary Create content property for Smart Link in the content tree
     * @request POST:/embeds/{id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified Smart Link in the content tree or the Smart Link was not found.
     */
    createSmartLinkProperty: (
      id: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/embeds/${id}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified Smart Link in the content tree. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the content tree.
     *
     * @tags Content Properties
     * @name GetSmartLinkContentPropertiesById
     * @summary Get content property for Smart Link in the content tree by id
     * @request GET:/embeds/{embed-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified Smart Link in the content tree, the Smart Link was not found, or the property was not found.
     */
    getSmartLinkContentPropertiesById: (
      embedId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/embeds/${embedId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a Smart Link in the content tree by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the Smart Link in the content tree.
     *
     * @tags Content Properties
     * @name UpdateSmartLinkPropertyById
     * @summary Update content property for Smart Link in the content tree by id
     * @request PUT:/embeds/{embed-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified Smart Link in the content tree or the Smart Link was not found.
     */
    updateSmartLinkPropertyById: (
      embedId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/embeds/${embedId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a Smart Link in the content tree by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the Smart Link in the content tree.
     *
     * @tags Content Properties
     * @name DeleteSmartLinkPropertyById
     * @summary Delete content property for Smart Link in the content tree by id
     * @request DELETE:/embeds/{embed-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified Smart Link in the content tree or the Smart Link was not found.
     */
    deleteSmartLinkPropertyById: (
      embedId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/embeds/${embedId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific Smart Link in the content tree. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the Smart Link in the content tree and its corresponding space.
     *
     * @tags Operation
     * @name GetSmartLinkOperations
     * @summary Get permitted operations for a Smart Link in the content tree
     * @request GET:/embeds/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the requested Smart Link in the content tree or the Smart Link was not found.
     */
    getSmartLinkOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/embeds/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all children for given smart link id in the content tree. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only content that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetSmartLinkDirectChildren
 * @summary Get direct children of a Smart Link
 * @request GET:/embeds/{id}/direct-children
 * @secure
 * @response `200` `{
    results?: (APIChildrenResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested children are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified smart link or the smart link was not found.
 */
    getSmartLinkDirectChildren: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of items per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildrenResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/embeds/${id}/direct-children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns descendants in the content tree for a given smart link by ID in top-to-bottom order (that is, the highest descendant is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the cursor in the response payload. There is also a `depth` parameter specifying depth of descendants to be fetched. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each descendant. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the smart link and its corresponding space
 *
 * @tags Descendants
 * @name GetSmartLinkDescendants
 * @summary Get descendants of a smart link
 * @request GET:/embeds/{id}/descendants
 * @secure
 * @response `200` `{
    results?: (APIDescendantsResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested descendants are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified smart link or the smart link was not found.
 */
    getSmartLinkDescendants: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the cursor to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * Maximum depth of descendants to return. If more results are required, use the endpoint corresponding to the content type of the deepest descendant to fetch more descendants.
         * @format int32
         * @min 1
         * @max 5
         * @default 2
         */
        depth?: number;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIDescendantsResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/embeds/${id}/descendants`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all ancestors for a given Smart Link in the content tree by ID in top-to-bottom order (that is, the highest ancestor is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the ID of first ancestor in the response payload. This endpoint returns minimal information about each ancestor. To fetch more details, use a related endpoint, such as [Get Smart Link in the content tree by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the Smart Link in the content tree and its corresponding space
 *
 * @tags Ancestors
 * @name GetSmartLinkAncestors
 * @summary Get all ancestors of Smart Link in content tree
 * @request GET:/embeds/{id}/ancestors
 * @secure
 * @response `200` `{
    results?: (APIAncestor)[],

}` Returned if the requested ancestors are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified Smart Link in the content tree or the Smart Link was not found.
 */
    getSmartLinkAncestors: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the highest ancestor's ID to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAncestor[];
        },
        void
      >({
        path: `/embeds/${id}/ancestors`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  folders = {
    /**
 * @description Creates a folder in the space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space. Permission to create a folder in the space.
 *
 * @tags Folder
 * @name CreateFolder
 * @summary Create folder
 * @request POST:/folders
 * @secure
 * @response `200` `(APIFolderSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the folder was successfully created in the content tree.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The space does not exist - The user does not have permissions to view the space - The user does not have the needed permissions to create a folder in the provided space
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    createFolder: (
      data: {
        /** ID of the space. */
        spaceId: string;
        /** Title of the folder. */
        title?: string;
        /** The parent content ID of the folder. */
        parentId?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIFolderSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/folders`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific folder. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder and its corresponding space.
 *
 * @tags Folder
 * @name GetFolderById
 * @summary Get folder by id
 * @request GET:/folders/{id}
 * @secure
 * @response `200` `(APIFolderSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested folder is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested folder or the folder was not found.
 */
    getFolderById: (
      id: number,
      query?: {
        /**
         * Includes collaborators on the folder.
         * @default false
         */
        "include-collaborators"?: boolean;
        /**
         * Includes direct children of the folder, as defined in the `ChildrenResponse` object.
         * @default false
         */
        "include-direct-children"?: boolean;
        /**
         * Includes operations associated with this folder in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes content properties associated with this folder in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIFolderSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/folders/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a folder by id. Deleting a folder moves the folder to the trash, where it can be restored later **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder and its corresponding space. Permission to delete folders in the space.
     *
     * @tags Folder
     * @name DeleteFolder
     * @summary Delete folder
     * @request DELETE:/folders/{id}
     * @secure
     * @response `204` `void` Returned if the folder was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided folder does not exist - The user does not have permissions to view the folder - The user does not have the needed permissions to delete folder in the space
     */
    deleteFolder: (id: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/folders/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Retrieves Content Properties tied to a specified folder. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder.
 *
 * @tags Content Properties
 * @name GetFolderContentProperties
 * @summary Get content properties for folder
 * @request GET:/folders/{id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
 */
    getFolderContentProperties: (
      id: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/folders/${id}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a folder. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the folder.
     *
     * @tags Content Properties
     * @name CreateFolderProperty
     * @summary Create content property for folder
     * @request POST:/folders/{id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
     */
    createFolderProperty: (
      id: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/folders/${id}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified folder. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder.
     *
     * @tags Content Properties
     * @name GetFolderContentPropertiesById
     * @summary Get content property for folder by id
     * @request GET:/folders/{folder-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified folder, the folder was not found, or the property was not found.
     */
    getFolderContentPropertiesById: (
      folderId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/folders/${folderId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a folder by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder.
     *
     * @tags Content Properties
     * @name UpdateFolderPropertyById
     * @summary Update content property for folder by id
     * @request PUT:/folders/{folder-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
     */
    updateFolderPropertyById: (
      folderId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/folders/${folderId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a folder by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the folder.
     *
     * @tags Content Properties
     * @name DeleteFolderPropertyById
     * @summary Delete content property for folder by id
     * @request DELETE:/folders/{folder-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
     */
    deleteFolderPropertyById: (
      folderId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/folders/${folderId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific folder. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the folder and its corresponding space.
     *
     * @tags Operation
     * @name GetFolderOperations
     * @summary Get permitted operations for a folder
     * @request GET:/folders/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the requested folder or the folder was not found.
     */
    getFolderOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/folders/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all children for given folder id in the content tree. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each child. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only content that the user has permission to view will be returned.
 *
 * @tags Children
 * @name GetFolderDirectChildren
 * @summary Get direct children of a folder
 * @request GET:/folders/{id}/direct-children
 * @secure
 * @response `200` `{
    results?: (APIChildrenResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested children are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
 */
    getFolderDirectChildren: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of items per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildrenResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/folders/${id}/direct-children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns descendants in the content tree for a given folder by ID in top-to-bottom order (that is, the highest descendant is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the cursor in the response payload. There is also a `depth` parameter specifying depth of descendants to be fetched. The following types of content will be returned: - Database - Embed - Folder - Page - Whiteboard This endpoint returns minimal information about each descendant. To fetch more details, use a related endpoint based on the content type, such as: - [Get database by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-database/#api-databases-id-get) - [Get embed by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-embeds-id-get) - [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-folder/#api-folders-id-get) - [Get page by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get) - [Get whiteboard by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-whiteboard/#api-whiteboards-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the  and its corresponding space
 *
 * @tags Descendants
 * @name GetFolderDescendants
 * @summary Get descendants of folder
 * @request GET:/folders/{id}/descendants
 * @secure
 * @response `200` `{
    results?: (APIDescendantsResponse)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested descendants are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
 */
    getFolderDescendants: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the cursor to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * Maximum depth of descendants to return. If more results are required, use the endpoint corresponding to the content type of the deepest descendant to fetch more descendants.
         * @format int32
         * @min 1
         * @max 5
         * @default 2
         */
        depth?: number;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIDescendantsResponse[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/folders/${id}/descendants`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all ancestors for a given folder by ID in top-to-bottom order (that is, the highest ancestor is the first item in the response payload). The number of results is limited by the `limit` parameter and additional results (if available) will be available by calling this endpoint with the ID of first ancestor in the response payload. This endpoint returns minimal information about each ancestor. To fetch more details, use a related endpoint, such as [Get folder by id](https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-smart-link/#api-folders-id-get). **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Permission to view the folder and its corresponding space
 *
 * @tags Ancestors
 * @name GetFolderAncestors
 * @summary Get all ancestors of folder
 * @request GET:/folders/{id}/ancestors
 * @secure
 * @response `200` `{
    results?: (APIAncestor)[],

}` Returned if the requested ancestors are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified folder or the folder was not found.
 */
    getFolderAncestors: (
      id: number,
      query?: {
        /**
         * Maximum number of items per result to return. If more results exist, call the endpoint with the highest ancestor's ID to fetch the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIAncestor[];
        },
        void
      >({
        path: `/folders/${id}/ancestors`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  spaces = {
    /**
 * @description Returns all spaces. The results will be sorted by id ascending. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only spaces that the user has permission to view will be returned.
 *
 * @tags Space
 * @name GetSpaces
 * @summary Get spaces
 * @request GET:/spaces
 * @secure
 * @response `200` `{
    results?: (APISpaceBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested spaces are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getSpaces: (
      query?: {
        /**
         * Filter the results to spaces based on their IDs. Multiple IDs can be specified as a comma-separated list.
         * @maxItems 250
         */
        ids?: number[];
        /**
         * Filter the results to spaces based on their keys. Multiple keys can be specified as a comma-separated list.
         * @maxItems 250
         */
        keys?: string[];
        /** Filter the results to spaces based on their type. */
        type?: "global" | "collaboration" | "knowledge_base" | "personal";
        /** Filter the results to spaces based on their status. */
        status?: "current" | "archived";
        /** Filter the results to spaces based on their labels. Multiple labels can be specified as a comma-separated list. */
        labels?: string[];
        /** Filter the results to spaces favorited by the user with the specified account ID. */
        "favorited-by"?: string;
        /** Filter the results to spaces NOT favorited by the user with the specified account ID. */
        "not-favorited-by"?: string;
        /** Used to sort the result by a particular field. */
        sort?: APISpaceSortOrder;
        /** The content format type to be returned in the `description` field of the response. If available, the representation will be available under a response field of the same name under the `description` field. */
        "description-format"?: APISpaceDescriptionBodyRepresentation;
        /**
         * If the icon for the space should be fetched or not.
         * @default false
         */
        "include-icon"?: boolean;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of spaces per result to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpaceBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Creates a Space as specified in the payload. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to create spaces.
 *
 * @tags Space, EAP
 * @name CreateSpace
 * @summary Create space
 * @request POST:/spaces
 * @secure
 * @response `201` `(APISpaceBulk & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested space is created.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to create spaces.
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    createSpace: (
      data: {
        /** The name of the space to be created. */
        name: string;
        /** The key for the new space. See [Space Keys](https://support.atlassian.com/confluence-cloud/docs/create-a-space/). If the key property is not provided, the alias property is required to be used instead. */
        key?: string;
        /** This field will be used as the new identifier for the space in confluence page URLs. If the alias property is not provided, the key property is required to be used instead. Maximum 255 alphanumeric characters in length. */
        alias?: string;
        /** The description of the new/updated space. Note, only the 'plain' representation is currently supported. */
        description?: {
          /** The space description. */
          value?: string;
          /** The format of the description. */
          representation?: string;
        };
        roleAssignments?: {
          /** The principal of the role assignment. */
          principal?: APIPrincipal;
          /** The role to which the principal is assigned. */
          roleId?: string;
        }[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APISpaceBulk & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/spaces`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns a specific space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space.
 *
 * @tags Space
 * @name GetSpaceById
 * @summary Get space by id
 * @request GET:/spaces/{id}
 * @secure
 * @response `200` `(APISpaceSingle & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested space is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested space or the space was not found.
 */
    getSpaceById: (
      id: number,
      query?: {
        /** The content format type to be returned in the `description` field of the response. If available, the representation will be available under a response field of the same name under the `description` field. */
        "description-format"?: APISpaceDescriptionBodyRepresentation;
        /**
         * If the icon for the space should be fetched or not.
         * @default false
         */
        "include-icon"?: boolean;
        /**
         * Includes operations associated with this space in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes space properties associated with this space in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes space permissions associated with this space in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-permissions"?: boolean;
        /**
         * Includes role assignments associated with this space in the response. This parameter is only accepted for EAP sites.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-role-assignments"?: boolean;
        /**
         * Includes labels associated with this space in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-labels"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APISpaceSingle & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/spaces/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all blog posts in a space. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and view the space. Only blog posts that the user has permission to view will be returned.
 *
 * @tags Blog Post
 * @name GetBlogPostsInSpace
 * @summary Get blog posts in space
 * @request GET:/spaces/{id}/blogposts
 * @secure
 * @response `200` `{
    results?: (APIBlogPostBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested blog posts are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
 */
    getBlogPostsInSpace: (
      id: number,
      query?: {
        /** Used to sort the result by a particular field. */
        sort?: APIBlogPostSortOrder;
        /** Filter the results to blog posts based on their status. By default, `current` is used. */
        status?: ("current" | "deleted" | "trashed")[];
        /** Filter the results to blog posts based on their title. */
        title?: string;
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of blog posts per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIBlogPostBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/blogposts`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the labels of specific space. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space. Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetSpaceLabels
 * @summary Get labels for space
 * @request GET:/spaces/{id}/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested space or the space was not found.
 */
    getSpaceLabels: (
      id: number,
      query?: {
        /**
         * Filter the results to labels based on their prefix.
         * @default "my, team"
         */
        prefix?: "my" | "team";
        /** Used to sort the result by a particular field. */
        sort?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the labels of space content (pages, blogposts etc). The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space. Only labels that the user has permission to view will be returned.
 *
 * @tags Label
 * @name GetSpaceContentLabels
 * @summary Get labels for space content
 * @request GET:/spaces/{id}/content/labels
 * @secure
 * @response `200` `{
    results?: (APILabel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested labels are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested space or the space was not found.
 */
    getSpaceContentLabels: (
      id: number,
      query?: {
        /**
         * Filter the results to labels based on their prefix.
         * @default "my, team"
         */
        prefix?: "my" | "team";
        /** Used to sort the result by a particular field. */
        sort?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of labels per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILabel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/content/labels`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all custom content for a given type within a given space. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the custom content and the corresponding space.
 *
 * @tags Custom Content
 * @name GetCustomContentByTypeInSpace
 * @summary Get custom content by type in space
 * @request GET:/spaces/{id}/custom-content
 * @secure
 * @response `200` `{
    results?: (APICustomContentBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested custom content is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the space is not found. Returned if the type of custom content is not found. Note, this is distinct from the type being present, but no instances of the type, which would be a 200 with empty results.
 */
    getCustomContentByTypeInSpace: (
      id: number,
      query: {
        /** The type of custom content being requested. See: https://developer.atlassian.com/cloud/confluence/custom-content/ for additional details on custom content. */
        type: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /**
         * The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field.
         *
         * Note: If the custom content body type is `storage`, the `storage` and `atlas_doc_format` body formats are able to be returned. If the custom content body type is `raw`, only the `raw` body format is able to be returned.
         */
        "body-format"?: APICustomContentBodyRepresentation;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICustomContentBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/custom-content`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the corresponding space.
     *
     * @tags Operation
     * @name GetSpaceOperations
     * @summary Get permitted operations for space
     * @request GET:/spaces/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the space or the space was not found.
     */
    getSpaceOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/spaces/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all pages in a space. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and 'View' permission for the space. Only pages that the user has permission to view will be returned.
 *
 * @tags Page
 * @name GetPagesInSpace
 * @summary Get pages in space
 * @request GET:/spaces/{id}/pages
 * @secure
 * @response `200` `{
    results?: (APIPageBulk)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested pages are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
 */
    getPagesInSpace: (
      id: number,
      query?: {
        /**
         * Filter the results to pages at the root level of the space or to all pages in the space.
         * @default "all"
         */
        depth?: "all" | "root";
        /** Used to sort the result by a particular field. */
        sort?: APIPageSortOrder;
        /** Filter the results to pages based on their status. By default, `current` and `archived` are used. */
        status?: ("current" | "archived" | "deleted" | "trashed")[];
        /** Filter the results to pages based on their title. */
        title?: string;
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIPageBulk[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/pages`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all properties for the given space. Space properties are a key-value storage associated with a space. The limit parameter specifies the maximum number of results returned in a single response. Use the `link` response header to paginate through additional results. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and 'View' permission for the space.
 *
 * @tags Space Properties
 * @name GetSpaceProperties
 * @summary Get space properties in space
 * @request GET:/spaces/{space-id}/properties
 * @secure
 * @response `200` `{
    results?: (APISpaceProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested space properties are returned. `results` may be empty if no results were found.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
 */
    getSpaceProperties: (
      spaceId: number,
      query?: {
        /** The key of the space property to retrieve. This should be used when a user knows the key of their property, but needs to retrieve the id for use in other methods. */
        key?: string;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of pages per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpaceProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${spaceId}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new space property. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and 'Admin' permission for the space.
     *
     * @tags Space Properties
     * @name CreateSpaceProperty
     * @summary Create space property in space
     * @request POST:/spaces/{space-id}/properties
     * @secure
     * @response `201` `APISpaceProperty` Returned if the space property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
     */
    createSpaceProperty: (
      spaceId: number,
      data: APISpacePropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APISpaceProperty, void>({
        path: `/spaces/${spaceId}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a space property by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and 'View' permission for the space.
     *
     * @tags Space Properties
     * @name GetSpacePropertyById
     * @summary Get space property by id
     * @request GET:/spaces/{space-id}/properties/{property-id}
     * @secure
     * @response `200` `APISpaceProperty` Returned if the space property was retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
     */
    getSpacePropertyById: (
      spaceId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APISpaceProperty, void>({
        path: `/spaces/${spaceId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a space property by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and 'Admin' permission for the space.
     *
     * @tags Space Properties
     * @name UpdateSpacePropertyById
     * @summary Update space property by id
     * @request PUT:/spaces/{space-id}/properties/{property-id}
     * @secure
     * @response `200` `APISpaceProperty` Returned if the space property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
     */
    updateSpacePropertyById: (
      spaceId: number,
      propertyId: number,
      data: APISpacePropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APISpaceProperty, void>({
        path: `/spaces/${spaceId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a space property by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission) and 'Admin' permission for the space.
     *
     * @tags Space Properties
     * @name DeleteSpacePropertyById
     * @summary Delete space property by id
     * @request DELETE:/spaces/{space-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the space property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified space or the space was not found.
     */
    deleteSpacePropertyById: (
      spaceId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/spaces/${spaceId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns space permission assignments for a specific space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space.
 *
 * @tags Space Permissions
 * @name GetSpacePermissionsAssignments
 * @summary Get space permissions assignments
 * @request GET:/spaces/{id}/permissions
 * @secure
 * @response `200` `{
    results?: (APISpacePermissionAssignment)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested assignments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the requested space permission assignments or the space was not found.
 */
    getSpacePermissionsAssignments: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of assignments to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpacePermissionAssignment[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/permissions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves the space role assignments. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the space.
 *
 * @tags Space Roles, EAP
 * @name GetSpaceRoleAssignments
 * @summary Get space role assignments
 * @request GET:/spaces/{id}/role-assignments
 * @secure
 * @response `200` `{
    results?: (APISpaceRoleAssignment)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested space role assignments are retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the space or the space was not found.
 */
    getSpaceRoleAssignments: (
      id: number,
      query?: {
        /** Filters the returned role assignments to the provided role ID. */
        "role-id"?: string;
        /** Filters the returned role assignments to the provided role type. */
        "role-type"?: string;
        /** Filters the returned role assignments to the provided principal id. If specified, a principal-type must also be specified. Paired with a `principal-type` of `ACCESS_CLASS`, valid values include [`anonymous-users`, `jsm-project-admins`, `authenticated-users`, `all-licensed-users`, `all-product-admins`] */
        "principal-id"?: string;
        /** Filters the returned role assignments to the provided principal type. If specified, a principal-id must also be specified. */
        "principal-type"?: APIPrincipalType;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of space roles to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpaceRoleAssignment[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/role-assignments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Sets space role assignments as specified in the payload. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to manage roles in the space.
 *
 * @tags Space Roles, EAP
 * @name SetSpaceRoleAssignments
 * @summary Set space role assignments
 * @request POST:/spaces/{id}/role-assignments
 * @secure
 * @response `200` `{
    results?: (APISpaceRoleAssignment)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested update to space role assignments succeeds in its entirety.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to set roles in the space, or the space was not found.
 * @response `413` `void` Returned if the request is too large in size (over 5 MB).
 */
    setSpaceRoleAssignments: (
      id: number,
      data: {
        /** The principal of the role assignment. */
        principal: APIPrincipal;
        /** The role to which the principal is assigned. */
        roleId?: string;
      }[],
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpaceRoleAssignment[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/spaces/${id}/role-assignments`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/) for a specific space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and permission to view the space.
     *
     * @tags Classification Level
     * @name GetSpaceDefaultClassificationLevel
     * @summary Get space default classification level
     * @request GET:/spaces/{id}/classification-level/default
     * @secure
     * @response `200` `APIClassificationLevel` Returned if the requested default classification level for a space is returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Default classification level is not applied to the space - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified space or the space was not found
     */
    getSpaceDefaultClassificationLevel: (
      id: number,
      params: RequestParams = {},
    ) =>
      this.request<APIClassificationLevel, void>({
        path: `/spaces/${id}/classification-level/default`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update the [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/) for a specific space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and 'Admin' permission for the space.
     *
     * @tags Classification Level
     * @name PutSpaceDefaultClassificationLevel
     * @summary Update space default classification level
     * @request PUT:/spaces/{id}/classification-level/default
     * @secure
     * @response `204` `void` Returned if the default classification level was successfully updated.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified space or the space was not found
     */
    putSpaceDefaultClassificationLevel: (
      id: number,
      data: {
        /** The ID of the classification level. */
        id: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/spaces/${id}/classification-level/default`,
        method: "PUT",
        body: data,
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the [default classification level](https://support.atlassian.com/security-and-access-policies/docs/what-is-a-default-classification-level/) for a specific space. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission) and 'Admin' permission for the space.
     *
     * @tags Classification Level
     * @name DeleteSpaceDefaultClassificationLevel
     * @summary Delete space default classification level
     * @request DELETE:/spaces/{id}/classification-level/default
     * @secure
     * @response `204` `void` Returned if the default classification level was successfully deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permission to view the specified space or the space was not found
     */
    deleteSpaceDefaultClassificationLevel: (
      id: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/spaces/${id}/classification-level/default`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  spacePermissions = {
    /**
 * @description Retrieves the available space permissions. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site.
 *
 * @tags Space Permissions, EAP
 * @name GetAvailableSpacePermissions
 * @summary Get available space permissions
 * @request GET:/space-permissions
 * @secure
 * @response `200` `{
    results?: (APISpacePermission)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested space permissions are retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the available space permissions.
 */
    getAvailableSpacePermissions: (
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of space permissions to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpacePermission[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/space-permissions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  spaceRoles = {
    /**
 * @description Retrieves the available space roles. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site; if requesting a certain space's roles, permission to view the space.
 *
 * @tags Space Roles, EAP
 * @name GetAvailableSpaceRoles
 * @summary Get available space roles
 * @request GET:/space-roles
 * @secure
 * @response `200` `{
    results?: (APISpaceRole)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested space roles are retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the available space roles.
 */
    getAvailableSpaceRoles: (
      query?: {
        /** The space ID for which to filter available space roles; if empty, return all available space roles for the tenant. */
        "space-id"?: string;
        /** The space role type to filter results by. */
        "role-type"?: string;
        /** The principal ID to filter results by. If specified, a principal-type must also be specified. Paired with a `principal-type` of `ACCESS_CLASS`, valid values include [`anonymous-users`, `jsm-project-admins`, `authenticated-users`, `all-licensed-users`, `all-product-admins`] */
        "principal-id"?: string;
        /** The principal type to filter results by. If specified, a principal-id must also be specified. */
        "principal-type"?: APIPrincipalType;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of space roles to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APISpaceRole[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/space-roles`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves the space role by ID. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site.
 *
 * @tags Space Roles, EAP
 * @name GetSpaceRolesById
 * @summary Get space role by ID
 * @request GET:/space-roles/{id}
 * @secure
 * @response `200` `(APISpaceRole & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the requested space role is retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the space role.
 */
    getSpaceRolesById: (id: number, params: RequestParams = {}) =>
      this.request<
        APISpaceRole & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/space-roles/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  footerComments = {
    /**
 * @description Returns all footer comments. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the container and its corresponding space.
 *
 * @tags Comment
 * @name GetFooterComments
 * @summary Get footer comments
 * @request GET:/footer-comments
 * @secure
 * @response `200` `{
    results?: (APIFooterCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested footer comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getFooterComments: (
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of footer comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIFooterCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/footer-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Create a footer comment. The footer comment can be made against several locations: - at the top level (specifying pageId or blogPostId in the request body) - as a reply (specifying parentCommentId in the request body) - against an attachment (note: this is different than the comments added via the attachment properties page on the UI, which are referred to as version comments) - against a custom content **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to create comments in the space.
 *
 * @tags Comment
 * @name CreateFooterComment
 * @summary Create footer comment
 * @request POST:/footer-comments
 * @secure
 * @response `201` `(APIFooterCommentModel & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the footer comment is created.
 * @response `400` `void` Returned if an invalid request is provided
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The page, blog post, parent comment, or attachment was not found - The calling user does not have permission to view the parent page/blog post - The user is forbidden from creating a comment tied to a resource they are allowed to view
 */
    createFooterComment: (
      data: APICreateFooterCommentModel,
      params: RequestParams = {},
    ) =>
      this.request<
        APIFooterCommentModel & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/footer-comments`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves a footer comment by id **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the container and its corresponding space.
 *
 * @tags Comment
 * @name GetFooterCommentById
 * @summary Get footer comment by id
 * @request GET:/footer-comments/{comment-id}
 * @secure
 * @response `200` `(APIFooterCommentModel & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the footer comment is successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the comment or the comment was not found.
 */
    getFooterCommentById: (
      commentId: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentationSingle;
        /** Allows you to retrieve a previously published version. Specify the previous version's number to retrieve its details. */
        version?: number;
        /**
         * Includes content properties associated with this footer comment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes operations associated with this footer comment in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes likes associated with this footer comment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-likes"?: boolean;
        /**
         * Includes versions associated with this footer comment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-versions"?: boolean;
        /**
         * Includes the current version associated with this footer comment in the response.
         * By default this is included and can be omitted by setting the value to `false`.
         * @default true
         */
        "include-version"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIFooterCommentModel & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/footer-comments/${commentId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a footer comment. This can be used to update the body text of a comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to create comments in the space.
     *
     * @tags Comment
     * @name UpdateFooterComment
     * @summary Update footer comment
     * @request PUT:/footer-comments/{comment-id}
     * @secure
     * @response `200` `APIFooterCommentModel` Returned if the footer comment is updated successfully
     * @response `400` `void` Returned if an invalid request is provided
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The comment was not found - The calling user does not have permission to view the comment - The user is forbidden from updating a comment tied to a resource they are allowed to view
     */
    updateFooterComment: (
      commentId: number,
      data: APIUpdateFooterCommentModel & {
        _links?: {
          /** Base url of the Confluence site. */
          base?: string;
        };
      },
      params: RequestParams = {},
    ) =>
      this.request<APIFooterCommentModel, void>({
        path: `/footer-comments/${commentId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a footer comment. This is a permanent deletion and cannot be reverted. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to delete comments in the space.
     *
     * @tags Comment
     * @name DeleteFooterComment
     * @summary Delete footer comment
     * @request DELETE:/footer-comments/{comment-id}
     * @secure
     * @response `204` `void` Returned if the footer comment is deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The comment was not found - The calling user does not have permission to view the comment - The user is forbidden from deleting a comment tied to a resource they are allowed to view
     */
    deleteFooterComment: (commentId: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/footer-comments/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the children footer comments of specific comment. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Comment
 * @name GetFooterCommentChildren
 * @summary Get children footer comments
 * @request GET:/footer-comments/{id}/children
 * @secure
 * @response `200` `{
    results?: (APIChildrenCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested footer comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the parent page/blog post or the page/blog post was not found.
 */
    getFooterCommentChildren: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of footer comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIChildrenCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/footer-comments/${id}/children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the count of likes of specific footer comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page/blogpost and its corresponding space.
 *
 * @tags Like
 * @name GetFooterLikeCount
 * @summary Get like count for footer comment
 * @request GET:/footer-comments/{id}/likes/count
 * @secure
 * @response `200` `{
  \**
   * The count number
   * @format int64
   *\
    count?: number,

}` Returned if the requested count is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the comment or the comment was not found.
 */
    getFooterLikeCount: (id: number, params: RequestParams = {}) =>
      this.request<
        {
          /**
           * The count number
           * @format int64
           */
          count?: number;
        },
        void
      >({
        path: `/footer-comments/${id}/likes/count`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the account IDs of likes of specific footer comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page/blogpost and its corresponding space.
 *
 * @tags Like
 * @name GetFooterLikeUsers
 * @summary Get account IDs of likes for footer comment
 * @request GET:/footer-comments/{id}/likes/users
 * @secure
 * @response `200` `{
    results?: (APILike)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested account IDs are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the comment or the comment was not found.
 */
    getFooterLikeUsers: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of account IDs per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 0
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILike[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/footer-comments/${id}/likes/users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific footer comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the footer comment and its corresponding space.
     *
     * @tags Operation
     * @name GetFooterCommentOperations
     * @summary Get permitted operations for footer comment
     * @request GET:/footer-comments/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested footer comment or the footer comment was not found.
     */
    getFooterCommentOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/footer-comments/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves the versions of the specified footer comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blog post and its corresponding space.
 *
 * @tags Version
 * @name GetFooterCommentVersions
 * @summary Get footer comment versions
 * @request GET:/footer-comments/{id}/versions
 * @secure
 * @response `200` `{
    results?: (APICommentVersion)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested footer comment versions are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified page or blog post, the footer comment was not found, or the version number does not exist.
 */
    getFooterCommentVersions: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of versions per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APIVersionSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICommentVersion[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/footer-comments/${id}/versions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves version details for the specified footer comment version. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blog post and its corresponding space.
     *
     * @tags Version
     * @name GetFooterCommentVersionDetails
     * @summary Get version details for footer comment version
     * @request GET:/footer-comments/{id}/versions/{version-number}
     * @secure
     * @response `200` `APIDetailedVersion` Returned if the requested version details are successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page or blog post, the footer comment was not found, or the version number does not exist.
     */
    getFooterCommentVersionDetails: (
      id: number,
      versionNumber: number,
      params: RequestParams = {},
    ) =>
      this.request<APIDetailedVersion, void>({
        path: `/footer-comments/${id}/versions/${versionNumber}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  inlineComments = {
    /**
 * @description Returns all inline comments. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Comment
 * @name GetInlineComments
 * @summary Get inline comments
 * @request GET:/inline-comments
 * @secure
 * @response `200` `{
    results?: (APIInlineCommentModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested inline comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getInlineComments: (
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of footer comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIInlineCommentModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/inline-comments`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Create an inline comment. This can be at the top level (specifying pageId or blogPostId in the request body) or as a reply (specifying parentCommentId in the request body). Note the inlineCommentProperties object in the request body is used to select the text the inline comment should be tied to. This is what determines the text highlighting when viewing a page in Confluence. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to create comments in the space.
 *
 * @tags Comment
 * @name CreateInlineComment
 * @summary Create inline comment
 * @request POST:/inline-comments
 * @secure
 * @response `201` `(APIInlineCommentModel & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the inline comment is created.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The page/blog post was not found - The calling user does not have permission to view the parent page/blog post - The user is forbidden from creating a comment tied to a resource they are allowed to view
 */
    createInlineComment: (
      data: APICreateInlineCommentModel,
      params: RequestParams = {},
    ) =>
      this.request<
        APIInlineCommentModel & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/inline-comments`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves an inline comment by id **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space.
 *
 * @tags Comment
 * @name GetInlineCommentById
 * @summary Get inline comment by id
 * @request GET:/inline-comments/{comment-id}
 * @secure
 * @response `200` `(APIInlineCommentModel & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the inline comment is successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the comment or the comment was not found.
 */
    getInlineCommentById: (
      commentId: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentationSingle;
        /** Allows you to retrieve a previously published version. Specify the previous version's number to retrieve its details. */
        version?: number;
        /**
         * Includes content properties associated with this inline comment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-properties"?: boolean;
        /**
         * Includes operations associated with this inline comment in the response, as defined in the `Operation` object.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-operations"?: boolean;
        /**
         * Includes likes associated with this inline comment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-likes"?: boolean;
        /**
         * Includes versions associated with this inline comment in the response.
         * The number of results will be limited to 50 and sorted in the default sort order.
         * A `meta` and `_links` property will be present to indicate if more results are available and a link to retrieve the rest of the results.
         * @default false
         */
        "include-versions"?: boolean;
        /**
         * Includes the current version associated with this inline comment in the response.
         * By default this is included and can be omitted by setting the value to `false`.
         * @default true
         */
        "include-version"?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        APIInlineCommentModel & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/inline-comments/${commentId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Update an inline comment. This can be used to update the body text of a comment and/or to resolve the comment **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to create comments in the space.
 *
 * @tags Comment
 * @name UpdateInlineComment
 * @summary Update inline comment
 * @request PUT:/inline-comments/{comment-id}
 * @secure
 * @response `200` `(APIInlineCommentModel & {
    _links?: {
  \** Base url of the Confluence site. *\
    base?: string,

},

})` Returned if the inline comment is updated successfully.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if: - The comment was not found - The calling user does not have permission to view the comment - The user is forbidden from updating a comment tied to a resource they are allowed to view
 */
    updateInlineComment: (
      commentId: number,
      data: APIUpdateInlineCommentModel,
      params: RequestParams = {},
    ) =>
      this.request<
        APIInlineCommentModel & {
          _links?: {
            /** Base url of the Confluence site. */
            base?: string;
          };
        },
        void
      >({
        path: `/inline-comments/${commentId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes an inline comment. This is a permanent deletion and cannot be reverted. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blogpost and its corresponding space. Permission to delete comments in the space.
     *
     * @tags Comment
     * @name DeleteInlineComment
     * @summary Delete inline comment
     * @request DELETE:/inline-comments/{comment-id}
     * @secure
     * @response `204` `void` Returned if the inline comment is deleted.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The comment was not found - The calling user does not have permission to view the comment - The user is forbidden from deleting a comment tied to a resource they are allowed to view
     */
    deleteInlineComment: (commentId: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/inline-comments/${commentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns the children inline comments of specific comment. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page and its corresponding space.
 *
 * @tags Comment
 * @name GetInlineCommentChildren
 * @summary Get children inline comments
 * @request GET:/inline-comments/{id}/children
 * @secure
 * @response `200` `{
    results?: (APIInlineCommentChildrenModel)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested footer comments are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the parent page/blog post or the page/blog post was not found.
 */
    getInlineCommentChildren: (
      id: number,
      query?: {
        /** The content format type to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used to sort the result by a particular field. */
        sort?: APICommentSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of footer comments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIInlineCommentChildrenModel[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/inline-comments/${id}/children`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the count of likes of specific inline comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page/blogpost and its corresponding space.
 *
 * @tags Like
 * @name GetInlineLikeCount
 * @summary Get like count for inline comment
 * @request GET:/inline-comments/{id}/likes/count
 * @secure
 * @response `200` `{
  \**
   * The count number
   * @format int64
   *\
    count?: number,

}` Returned if the requested count is returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the comment or the comment was not found.
 */
    getInlineLikeCount: (id: number, params: RequestParams = {}) =>
      this.request<
        {
          /**
           * The count number
           * @format int64
           */
          count?: number;
        },
        void
      >({
        path: `/inline-comments/${id}/likes/count`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns the account IDs of likes of specific inline comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page/blogpost and its corresponding space.
 *
 * @tags Like
 * @name GetInlineLikeUsers
 * @summary Get account IDs of likes for inline comment
 * @request GET:/inline-comments/{id}/likes/users
 * @secure
 * @response `200` `{
    results?: (APILike)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested account IDs are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the comment or the comment was not found.
 */
    getInlineLikeUsers: (
      id: number,
      query?: {
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of account IDs per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 0
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APILike[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/inline-comments/${id}/likes/users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the permitted operations on specific inline comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the parent content of the inline comment and its corresponding space.
     *
     * @tags Operation
     * @name GetInlineCommentOperations
     * @summary Get permitted operations for inline comment
     * @request GET:/inline-comments/{id}/operations
     * @secure
     * @response `200` `APIPermittedOperationsResponse` Returned if the requested operations are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the parent content of the requested inline comment or the inline comment was not found.
     */
    getInlineCommentOperations: (id: number, params: RequestParams = {}) =>
      this.request<APIPermittedOperationsResponse, void>({
        path: `/inline-comments/${id}/operations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieves the versions of the specified inline comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blog post and its corresponding space.
 *
 * @tags Version
 * @name GetInlineCommentVersions
 * @summary Get inline comment versions
 * @request GET:/inline-comments/{id}/versions
 * @secure
 * @response `200` `{
    results?: (APICommentVersion)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested inline comment versions are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified page or blog post, the inline comment was not found, or the version number does not exist.
 */
    getInlineCommentVersions: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of versions per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
        /** Used to sort the result by a particular field. */
        sort?: APIVersionSortOrder;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APICommentVersion[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/inline-comments/${id}/versions`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves version details for the specified inline comment version. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the content of the page or blog post and its corresponding space.
     *
     * @tags Version
     * @name GetInlineCommentVersionDetails
     * @summary Get version details for inline comment version
     * @request GET:/inline-comments/{id}/versions/{version-number}
     * @secure
     * @response `200` `APIDetailedVersion` Returned if the requested version details are successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page or blog post, the inline comment was not found, or the version number does not exist.
     */
    getInlineCommentVersionDetails: (
      id: number,
      versionNumber: number,
      params: RequestParams = {},
    ) =>
      this.request<APIDetailedVersion, void>({
        path: `/inline-comments/${id}/versions/${versionNumber}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  comments = {
    /**
 * @description Retrieves Content Properties attached to a specified comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the comment.
 *
 * @tags Content Properties
 * @name GetCommentContentProperties
 * @summary Get content properties for comment
 * @request GET:/comments/{comment-id}/properties
 * @secure
 * @response `200` `{
    results?: (APIContentProperty)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested content properties are successfully retrieved.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to view the specified comment or the comment was not found.
 */
    getCommentContentProperties: (
      commentId: number,
      query?: {
        /** Filters the response to return a specific content property with matching key (case sensitive). */
        key?: string;
        /** Used to sort the result by a particular field. */
        sort?: APIContentPropertySortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of attachments per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIContentProperty[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/comments/${commentId}/properties`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new content property for a comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to update the comment.
     *
     * @tags Content Properties
     * @name CreateCommentProperty
     * @summary Create content property for comment
     * @request POST:/comments/{comment-id}/properties
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was created successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified page or the page was not found.
     */
    createCommentProperty: (
      commentId: number,
      data: APIContentPropertyCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/comments/${commentId}/properties`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieves a specific Content Property by ID that is attached to a specified comment. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the comment.
     *
     * @tags Content Properties
     * @name GetCommentContentPropertiesById
     * @summary Get content property for comment by id
     * @request GET:/comments/{comment-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the requested content property is successfully retrieved.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified comment, the comment was not found, or the property was not found.
     */
    getCommentContentPropertiesById: (
      commentId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/comments/${commentId}/properties/${propertyId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a content property for a comment by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the comment.
     *
     * @tags Content Properties
     * @name UpdateCommentPropertyById
     * @summary Update content property for comment by id
     * @request PUT:/comments/{comment-id}/properties/{property-id}
     * @secure
     * @response `200` `APIContentProperty` Returned if the content property was updated successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified comment or the comment was not found.
     */
    updateCommentPropertyById: (
      commentId: number,
      propertyId: number,
      data: APIContentPropertyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<APIContentProperty, void>({
        path: `/comments/${commentId}/properties/${propertyId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a content property for a comment by its id. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the comment.
     *
     * @tags Content Properties
     * @name DeleteCommentPropertyById
     * @summary Delete content property for comment by id
     * @request DELETE:/comments/{comment-id}/properties/{property-id}
     * @secure
     * @response `204` `void` Returned if the content property was deleted successfully.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the specified comment or the comment was not found.
     */
    deleteCommentPropertyById: (
      commentId: number,
      propertyId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/comments/${commentId}/properties/${propertyId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  tasks = {
    /**
 * @description Returns all tasks. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). Only tasks that the user has permission to view will be returned.
 *
 * @tags Task
 * @name GetTasks
 * @summary Get tasks
 * @request GET:/tasks
 * @secure
 * @response `200` `{
    results?: (APITask)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested tasks are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getTasks: (
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
        /** Specifies whether to include blank tasks in the response. Defaults to `true`. */
        "include-blank-tasks"?: boolean;
        /** Filters on the status of the task. */
        status?: "complete" | "incomplete";
        /**
         * Filters on task ID. Multiple IDs can be specified.
         * @maxItems 250
         */
        "task-id"?: number[];
        /**
         * Filters on the space ID of the task. Multiple IDs can be specified.
         * @maxItems 250
         */
        "space-id"?: number[];
        /**
         * Filters on the page ID of the task. Multiple IDs can be specified. Note - page and blog post filters can be used in conjunction.
         * @maxItems 250
         */
        "page-id"?: number[];
        /**
         * Filters on the blog post ID of the task. Multiple IDs can be specified. Note - page and blog post filters can be used in conjunction.
         * @maxItems 250
         */
        "blogpost-id"?: number[];
        /**
         * Filters on the Account ID of the user who created this task. Multiple IDs can be specified.
         * @maxItems 250
         */
        "created-by"?: string[];
        /**
         * Filters on the Account ID of the user to whom this task is assigned. Multiple IDs can be specified.
         * @maxItems 250
         */
        "assigned-to"?: string[];
        /**
         * Filters on the Account ID of the user who completed this task. Multiple IDs can be specified.
         * @maxItems 250
         */
        "completed-by"?: string[];
        /**
         * Filters on start of date-time range of task based on creation date (inclusive). Input is epoch time in milliseconds.
         * @format int64
         */
        "created-at-from"?: number;
        /**
         * Filters on end of date-time range of task based on creation date (inclusive). Input is epoch time in milliseconds.
         * @format int64
         */
        "created-at-to"?: number;
        /**
         * Filters on start of date-time range of task based on due date (inclusive). Input is epoch time in milliseconds.
         * @format int64
         */
        "due-at-from"?: number;
        /**
         * Filters on end of date-time range of task based on due date (inclusive). Input is epoch time in milliseconds.
         * @format int64
         */
        "due-at-to"?: number;
        /**
         * Filters on start of date-time range of task based on completion date (inclusive). Input is epoch time in milliseconds.
         * @format int64
         */
        "completed-at-from"?: number;
        /**
         * Filters on end of date-time range of task based on completion date (inclusive). Input is epoch time in milliseconds.
         * @format int64
         */
        "completed-at-to"?: number;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of tasks per result to return. If more results exist, use the `Link` header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APITask[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/tasks`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns a specific task. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to view the containing page or blog post and its corresponding space.
     *
     * @tags Task
     * @name GetTaskById
     * @summary Get task by id
     * @request GET:/tasks/{id}
     * @secure
     * @response `200` `APITask` Returned if the requested task is returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to view the requested task or the task was not found.
     */
    getTaskById: (
      id: number,
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
      },
      params: RequestParams = {},
    ) =>
      this.request<APITask, void>({
        path: `/tasks/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a task by id. This endpoint currently only supports updating task status. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to edit the containing page or blog post and view its corresponding space.
     *
     * @tags Task
     * @name UpdateTask
     * @summary Update task
     * @request PUT:/tasks/{id}
     * @secure
     * @response `200` `APITask` Returned if the requested task is updated.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - The provided task does not exist - The user does not have permissions to view the task - The user does not have the needed permissions to update the containing page or blog post in the corresponding space
     */
    updateTask: (
      id: number,
      data: {
        /** ID of the task. */
        id?: string;
        /** Local ID of the task. This ID is local to the corresponding page or blog post. */
        localId?: string;
        /** ID of the space the task is in. */
        spaceId?: string;
        /** ID of the page the task is in. */
        pageId?: string;
        /** ID of the blog post the task is in. */
        blogPostId?: string;
        /** Status of the task. */
        status: "complete" | "incomplete";
        /** Account ID of the user who created this task. */
        createdBy?: string;
        /** Account ID of the user to whom this task is assigned. */
        assignedTo?: string;
        /** Account ID of the user who completed this task. */
        completedBy?: string;
        /**
         * Date and time when the task was created. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
         * @format date-time
         */
        createdAt?: string;
        /**
         * Date and time when the task was updated. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
         * @format date-time
         */
        updatedAt?: string;
        /**
         * Date and time when the task is due. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
         * @format date-time
         */
        dueAt?: string;
        /**
         * Date and time when the task was completed. In format "YYYY-MM-DDTHH:mm:ss.sssZ".
         * @format date-time
         */
        completedAt?: string;
      },
      query?: {
        /** The content format types to be returned in the `body` field of the response. If available, the representation will be available under a response field of the same name under the `body` field. */
        "body-format"?: APIPrimaryBodyRepresentation;
      },
      params: RequestParams = {},
    ) =>
      this.request<APITask, void>({
        path: `/tasks/${id}`,
        method: "PUT",
        query: query,
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  usersBulk = {
    /**
 * @description Returns user details for the ids provided in the request body. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission). The user must be able to view user profiles in the Confluence site.
 *
 * @tags User
 * @name CreateBulkUserLookup
 * @summary Create bulk user lookup using ids
 * @request POST:/users-bulk
 * @secure
 * @response `200` `{
    results?: (APIUser)[],
    _links?: APIMultiEntityLinks,

}` Returned if the user info is returned for the account IDs. `results` may be empty if no account IDs were found.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `404` `void` Returned if the calling user does not have permission to use Confluence or view user profiles.
 */
    createBulkUserLookup: (
      data: {
        /**
         * List of accountIds to retrieve user info for.
         * @maxItems 250
         * @minItems 1
         */
        accountIds: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIUser[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/users-bulk`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  user = {
    /**
 * @description Returns the list of emails from the input list that do not have access to site. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission).
 *
 * @tags User
 * @name CheckAccessByEmail
 * @summary Check site access for a list of emails
 * @request POST:/user/access/check-access-by-email
 * @secure
 * @response `200` `{
  \** List of emails that do not have access to site. *\
    emailsWithoutAccess?: (string)[],
  \** List of invalid emails provided in the request. *\
    invalidEmails?: (string)[],

}` Returns object with list of emails without access to site.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 * @response `404` `void` Returned if the calling user does not have permission to check access for emails on site.
 * @response `503` `void` Returned if API is disabled on site
 */
    checkAccessByEmail: (
      data: {
        /**
         * List of emails to check access to site.
         * @maxItems 100
         * @minItems 1
         */
        emails: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          /** List of emails that do not have access to site. */
          emailsWithoutAccess?: string[];
          /** List of invalid emails provided in the request. */
          invalidEmails?: string[];
        },
        void
      >({
        path: `/user/access/check-access-by-email`,
        method: "POST",
        body: data,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Invite a list of emails to the site. Ignores all invalid emails and no action is taken for the emails that already have access to the site. <b>NOTE:</b> This API is asynchronous and may take some time to complete. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Permission to access the Confluence site ('Can use' global permission).
     *
     * @tags User
     * @name InviteByEmail
     * @summary Invite a list of emails to the site
     * @request POST:/user/access/invite-by-email
     * @secure
     * @response `200` `void` Returns object with list of emails without access to site.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if the calling user does not have permission to check access for emails on site.
     * @response `503` `void` Returned if API is disabled on site
     */
    inviteByEmail: (
      data: {
        /**
         * List of emails to check access to site.
         * @maxItems 100
         * @minItems 1
         */
        emails: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/user/access/invite-by-email`,
        method: "POST",
        body: data,
        secure: true,
        ...params,
      }),
  };
  dataPolicies = {
    /**
     * @description Returns data policy metadata for the workspace. **[Permissions](#permissions) required:** Only apps can make this request. Permission to access the Confluence site ('Can use' global permission).
     *
     * @tags Data Policies
     * @name GetDataPolicyMetadata
     * @summary Get data policy metadata for the workspace
     * @request GET:/data-policies/metadata
     * @secure
     * @response `200` `APIDataPolicyMetadata` Returned if the request is successful.
     * @response `400` `void` Returned if the request is not valid.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing.
     */
    getDataPolicyMetadata: (params: RequestParams = {}) =>
      this.request<APIDataPolicyMetadata, void>({
        path: `/data-policies/metadata`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all spaces. The results will be sorted by id ascending. The number of results is limited by the `limit` parameter and additional results (if available) will be available through the `next` URL present in the `Link` response header. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: Only apps can make this request. Permission to access the Confluence site ('Can use' global permission). Only spaces that the app has permission to view will be returned.
 *
 * @tags Data Policies
 * @name GetDataPolicySpaces
 * @summary Get spaces with data policies
 * @request GET:/data-policies/spaces
 * @secure
 * @response `200` `{
    results?: (APIDataPolicySpace)[],
    _links?: APIMultiEntityLinks,

}` Returned if the requested spaces are returned.
 * @response `400` `void` Returned if an invalid request is provided.
 * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
 */
    getDataPolicySpaces: (
      query?: {
        /**
         * Filter the results to spaces based on their IDs. Multiple IDs can be specified as a comma-separated list.
         * @maxItems 250
         */
        ids?: number[];
        /**
         * Filter the results to spaces based on their keys. Multiple keys can be specified as a comma-separated list.
         * @maxItems 250
         */
        keys?: string[];
        /** Used to sort the result by a particular field. */
        sort?: APISpaceSortOrder;
        /** Used for pagination, this opaque cursor will be returned in the `next` URL in the `Link` response header. Use the relative URL in the `Link` header to retrieve the `next` set of results. */
        cursor?: string;
        /**
         * Maximum number of spaces per result to return. If more results exist, use the `Link` response header to retrieve a relative URL that will return the next set of results.
         * @format int32
         * @min 1
         * @max 250
         * @default 25
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          results?: APIDataPolicySpace[];
          _links?: APIMultiEntityLinks;
        },
        void
      >({
        path: `/data-policies/spaces`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  classificationLevels = {
    /**
     * @description Returns a list of [classification levels](https://developer.atlassian.com/cloud/admin/dlp/rest/intro/#Classification%20level) available. **[Permissions](https://confluence.atlassian.com/x/_AozKw) required**: 'Permission to access the Confluence site ('Can use' global permission).
     *
     * @tags Classification Level
     * @name GetClassificationLevels
     * @summary Get list of classification levels
     * @request GET:/classification-levels
     * @secure
     * @response `200` `(APIClassificationLevel)[]` Returned if classifications levels are returned.
     * @response `400` `void` Returned if an invalid request is provided.
     * @response `401` `void` Returned if the authentication credentials are incorrect or missing from the request.
     * @response `404` `void` Returned if: - Classification levels do not exist - Site's edition does not have entitlement(s) for [data classification](https://support.atlassian.com/security-and-access-policies/docs/what-is-data-classification/) - The calling user does not have permissions to access the Confluence site
     */
    getClassificationLevels: (params: RequestParams = {}) =>
      this.request<APIClassificationLevel[], void>({
        path: `/classification-levels`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  app = {
    /**
     * @description Creates or updates a Forge app property.
     *
     * @tags App Properties
     * @name PutForgeAppProperty
     * @summary Create or update a Forge app property.
     * @request PUT:/app/properties/{propertyKey}
     * @secure
     * @response `200` `void` Property updated.
     * @response `201` `void` Property created.
     * @response `400` `void` Property key longer than 127 characters, or request made with invalid JSON.
     * @response `401` `void` The request did not originate from the Forge app.
     * @response `403` `void` Returned when the request is forbidden due to one of the following: - The request attempts impersonation. Only requests made using `asApp()` are allowed. - The Forge app is not installed.
     */
    putForgeAppProperty: (
      propertyKey: string,
      data: object,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/app/properties/${propertyKey}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Deletes a Forge app property.
     *
     * @tags App Properties
     * @name DeleteForgeAppProperty
     * @summary Deletes a Forge app property.
     * @request DELETE:/app/properties/{propertyKey}
     * @secure
     * @response `204` `void` Property deleted.
     * @response `400` `void` Property key longer than 127 characters
     * @response `401` `void` The request did not originate from the Forge app.
     * @response `403` `void` Returned when the request is forbidden due to one of the following: - The request attempts impersonation. Only requests made using `asApp()` are allowed. - The Forge app is not installed.
     */
    deleteForgeAppProperty: (propertyKey: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/app/properties/${propertyKey}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
