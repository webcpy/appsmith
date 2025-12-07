import type { PageErrorMessageProps } from "pages/common/ErrorPages/Components/PageErrorMessage";

export // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function createMessage(format: (...strArgs: any[]) => string, ...args: any[]) {
  return format(...args);
}

/*
  For self hosted CE, it displays the string "Appsmith Community v1.10.0".
 */
export const APPSMITH_DISPLAY_VERSION = (edition: string, version: string) =>
  `Appsmith ${edition} ${version}`;
export const INTERCOM_CONSENT_MESSAGE = () =>
  `为了提供更好的支持，能否提供您的邮箱？`;
export const YES = () => `是`;
export const ARE_YOU_SURE = () => `您确定吗？`;
export const CHAT_WITH_US = () => `与我们聊天`;
export const ERROR_ADD_API_INVALID_URL = () =>
  `无法创建 API。请尝试向数据源添加 URL`;
export const ERROR_MESSAGE_NAME_EMPTY = () => `请选择名称`;
export const ERROR_MESSAGE_CREATE_APPLICATION = () =>
  `我们无法创建应用程序`;
export const APPLICATION_NAME_UPDATE = () => `应用程序名称已更新`;
export const ERROR_EMPTY_APPLICATION_NAME = () =>
  `应用程序名称不能为空`;
export const API_PATH_START_WITH_SLASH_ERROR = () => `路径不能以 / 开头`;
export const FIELD_REQUIRED_ERROR = () => `此字段为必填项`;
export const INPUT_DEFAULT_TEXT_MAX_CHAR_ERROR = (max: number) =>
  `默认文本长度必须小于或等于 ${max} 个字符`;
export const INPUT_TEXT_MAX_CHAR_ERROR = (max: number) =>
  `输入文本长度必须小于 ${max} 个字符`;
export const INPUT_DEFAULT_TEXT_MAX_NUM_ERROR = () =>
  `默认文本值必须小于允许的最大数字`;
export const INPUT_DEFAULT_TEXT_MIN_NUM_ERROR = () =>
  `默认文本值必须大于允许的最小数字`;
export const INPUT_INVALID_TYPE_ERROR = () =>
  `类型不匹配。请输入有效值`;
export const VALID_FUNCTION_NAME_ERROR = () =>
  `必须是有效的变量名（驼峰命名）`;
export const UNIQUE_NAME_ERROR = () => `名称必须唯一`;
export const NAME_SPACE_ERROR = () => `名称不能包含空格`;
export const APLHANUMERIC_HYPHEN_SLASH_SPACE_ERROR = () =>
  `名称只能包含字母数字字符、连字符、斜杠和空格`;

export const FORM_VALIDATION_EMPTY_EMAIL = () => `请输入邮箱`;
export const FORM_VALIDATION_INVALID_EMAIL = () =>
  `请输入有效的邮箱地址`;
export const ENTER_VIDEO_URL = () => `请输入有效的 URL`;
export const ENTER_AUDIO_URL = () => `请输入有效的 URL`;

export const FORM_VALIDATION_EMPTY_PASSWORD = () => `请输入密码`;
export const FORM_VALIDATION_PASSWORD_RULE = () =>
  `请输入 8 到 48 个字符之间的密码`;
export const FORM_VALIDATION_INVALID_PASSWORD = FORM_VALIDATION_PASSWORD_RULE;

export const LOGIN_PAGE_EMAIL_INPUT_LABEL = () => `邮箱`;
export const LOGIN_PAGE_PASSWORD_INPUT_LABEL = () => `密码`;
export const LOGIN_PAGE_EMAIL_INPUT_PLACEHOLDER = () => `输入您的邮箱`;
export const LOGIN_PAGE_PASSWORD_INPUT_PLACEHOLDER = () =>
  `输入您的密码`;
export const LOGIN_PAGE_INVALID_CREDS_ERROR = () =>
  `您输入的凭据可能不正确/无效。请重试或使用下面的按钮重置密码。`;
export const LOGIN_PAGE_INVALID_CREDS_FORGOT_PASSWORD_LINK = () =>
  `重置密码`;
export const NEW_TO_APPSMITH = () => `还没有账户？`;
export const LOGIN_PAGE_TITLE = () => `登录您的账户`;
export const LOGIN_PAGE_SUBTITLE = () => `登录您的账户`;

export const LOGIN_PAGE_LOGIN_BUTTON_TEXT = () => `登录`;
export const LOGIN_PAGE_FORGOT_PASSWORD_TEXT = () => `忘记密码`;
export const LOGIN_PAGE_REMEMBER_ME_LABEL = () => `记住我`;
export const LOGIN_PAGE_SIGN_UP_LINK_TEXT = () => `注册`;
export const SIGNUP_PAGE_TITLE = () => `创建您的账户`;
export const SIGNUP_PAGE_SUBTITLE = () => `使用您的工作区邮箱`;
export const SIGNUP_PAGE_EMAIL_INPUT_LABEL = () => `邮箱`;
export const SIGNUP_PAGE_EMAIL_INPUT_PLACEHOLDER = () => `输入您的邮箱`;
export const SIGNUP_PAGE_NAME_INPUT_PLACEHOLDER = () => `姓名`;
export const SIGNUP_PAGE_NAME_INPUT_LABEL = () => `姓名`;
export const SIGNUP_PAGE_PASSWORD_INPUT_LABEL = () => `密码`;
export const SIGNUP_PAGE_PASSWORD_INPUT_PLACEHOLDER = () =>
  `输入您的密码`;
export const SIGNUP_PAGE_LOGIN_LINK_TEXT = () => `登录`;
export const SIGNUP_PAGE_NAME_INPUT_SUBTEXT = () => `我们应该如何称呼您？`;
export const SIGNUP_PAGE_SUBMIT_BUTTON_TEXT = () => `注册`;
export const ALREADY_HAVE_AN_ACCOUNT = () => `已有账户？`;
export const LOOKING_TO_SELF_HOST = () => "想要自托管 Appsmith？";
export const VISIT_OUR_DOCS = () => "访问我们的文档";
export const ALREADY_USING_APPSMITH = () => `已在使用的 Appsmith？`;
export const USING_APPSMITH = () => `使用 Appsmith？`;
export const YOU_VE_ALREADY_SIGNED_INTO = () => `您已经登录到`;
export const SIGN_IN_TO_AN_EXISTING_ORGANISATION = () =>
  `登录到现有组织`;

export const SIGNUP_PAGE_SUCCESS = () =>
  `太棒了！您已成功注册。`;
export const SIGNUP_PAGE_SUCCESS_LOGIN_BUTTON_TEXT = () => `登录`;

export const RESET_PASSWORD_PAGE_PASSWORD_INPUT_LABEL = () => `新密码`;
export const RESET_PASSWORD_PAGE_PASSWORD_INPUT_PLACEHOLDER = () =>
  `新密码`;
export const RESET_PASSWORD_LOGIN_LINK_TEXT = () => `返回登录`;
export const RESET_PASSWORD_PAGE_TITLE = () => `重置密码`;
export const RESET_PASSWORD_SUBMIT_BUTTON_TEXT = () => `重置`;
export const RESET_PASSWORD_PAGE_SUBTITLE = () =>
  `为您的账户创建新密码 `;

export const RESET_PASSWORD_RESET_SUCCESS = () =>
  `您的密码已重置`; //`Your password has been reset. Please login` (see next entry));
export const RESET_PASSWORD_RESET_SUCCESS_LOGIN_LINK = () => `登录`;

export const RESET_PASSWORD_EXPIRED_TOKEN = () =>
  `密码重置链接已过期。请尝试生成新链接`;
export const RESET_PASSWORD_INVALID_TOKEN = () =>
  `密码重置链接无效。请尝试生成新链接`;
export const RESET_PASSWORD_FORGOT_PASSWORD_LINK = () => `忘记密码`;

export const FORGOT_PASSWORD_PAGE_EMAIL_INPUT_LABEL = () => `邮箱`;
export const FORGOT_PASSWORD_PAGE_EMAIL_INPUT_PLACEHOLDER = () =>
  `输入您的邮箱`;
export const FORGOT_PASSWORD_PAGE_TITLE = () => `重置密码`;
export const FORGOT_PASSWORD_PAGE_SUB_TITLE = () =>
  `输入与您账户关联的邮箱地址`;
export const FORGOT_PASSWORD_PAGE_SUBTITLE = () =>
  `我们将向下面的邮箱发送重置链接`;
export const FORGOT_PASSWORD_PAGE_SUBMIT_BUTTON_TEXT = () => `发送重置链接`;
export const FORGOT_PASSWORD_SUCCESS_TEXT = (email: string) =>
  `密码重置链接已发送到您在 Appsmith 注册的邮箱地址 ${email}。`;

export const VERIFICATION_PENDING_TITLE = () => `检查您的收件箱`;
export const VERIFICATION_PENDING_BODY = () =>
  `要完成账户设置，请点击我们通过邮件发送给您的验证链接 `;

export const VERIFICATION_PENDING_NOT_YOU = () => `不是您？`;

export const VERIFICATION_PENDING_NO_EMAIL = () =>
  `收件箱或垃圾邮件文件夹中没有邮件？`;

export const VERIFICATION_PENDING_RESEND_LINK = () => `重新发送链接`;

export const VERIFY_ERROR_ALREADY_VERIFIED_TITLE = () =>
  `邮箱已验证`;

export const VERIFY_ERROR_EXPIRED_TITLE = () => "糟糕，此链接已过期";

export const VERIFY_ERROR_MISMATCH_TITLE = () =>
  "此链接似乎已损坏。请请求新链接";

export const PRIVACY_POLICY_LINK = () => `隐私政策`;
export const TERMS_AND_CONDITIONS_LINK = () => `条款和条件`;

export const ERROR_500 = () =>
  `抱歉，出现了问题。我们正在尝试修复。`;
export const ERROR_0 = () =>
  `我们无法连接到服务器。请检查您的网络连接`;
export const ERROR_401 = () =>
  `我们无法验证您的身份。请重新登录。`;
export const ERROR_413 = (maxFileSize: number) =>
  `负载过大。文件大小不能超过 ${maxFileSize}MB。`;
export const GENERIC_API_EXECUTION_ERROR = () => `API 执行错误`;
export const APPSMITH_HTTP_ERROR_413 = () => `413 内容过大`;
export const ERROR_403 = (entity: string, userEmail: string) =>
  `抱歉，您的账户（${userEmail}）似乎没有更新此 ${entity} 所需的访问权限。请联系您的 Appsmith 管理员解决此问题。`;
export const PAGE_NOT_FOUND_ERROR = () =>
  `您要查找的页面不存在或无法找到`;
export const INVALID_URL_ERROR = () => `无效的 URL`;
export const INVALID_NAME_ERROR = () => `无效的名称`;
export const MAKE_APPLICATION_PUBLIC = () => "将应用程序设为公开";
export const MAKE_APPLICATION_PUBLIC_TOOLTIP = () =>
  "公开应用可供任何能够访问您的 Appsmith 实例的人访问";
export const INVITE_TAB = () => "邀请";
export const INVITE_USERS_VALIDATION_EMAIL_LIST = () =>
  `发现无效的邮箱地址`;
export const INVITE_USERS_VALIDATION_ROLE_EMPTY = () => `请选择角色`;
export const APPLICATION_INVITE = (name: string) => `邀请用户加入 ${name}`;
export const INVITE_USERS_EMAIL_LIST_PLACEHOLDER = () =>
  `逗号分隔的邮箱`;
export const INVITE_USERS_ROLE_SELECT_PLACEHOLDER = () => `选择角色`;
export const INVITE_USERS_ROLE_SELECT_LABEL = () => `角色`;
export const INVITE_USERS_EMAIL_LIST_LABEL = () => `用户邮箱`;
export const INVITE_USERS_ADD_EMAIL_LIST_FIELD = () => `添加更多`;
export const INVITE_USERS_MESSAGE = () => `邀请用户`;
export const INVITE_USERS_PLACEHOLDER = () => `输入邮箱地址`;
export const INVITE_USERS_SUBMIT_BUTTON_TEXT = () => `邀请用户`;
export const INVITE_USERS_SUBMIT_SUCCESS = (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  cloudHosting?: boolean,
) => `用户已成功邀请`;
export const INVITE_USER_SUBMIT_SUCCESS = (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  cloudHosting?: boolean,
) => `用户已成功邀请`;
export const INVITE_USERS_VALIDATION_EMAILS_EMPTY = () =>
  `请输入用户邮箱`;
export const INVITE_USER_RAMP_TEXT = () =>
  "用户将有权访问工作区中的所有应用程序。要获得应用程序级别的访问权限，请试用我们的 ";
export const CUSTOM_ROLES_RAMP_TEXT = () =>
  "要构建和分配自定义角色，请试用我们的 ";
export const ASSIGN_CUSTOM_ROLE = () => "分配自定义角色";
export const CUSTOM_ROLE_TEXT = () => "自定义角色";
export const CUSTOM_ROLE_DISABLED_OPTION_TEXT = () =>
  "可以访问特定应用程序或仅访问应用程序内的某些页面和查询";
export const USERS_HAVE_ACCESS_TO_ALL_APPS = () =>
  "用户将有权访问此工作区中的所有应用程序";
export const USERS_HAVE_ACCESS_TO_ONLY_THIS_APP = () =>
  "用户只能访问此应用程序";
export const NO_USERS_INVITED = () => "您还没有邀请任何用户";
export const BUSINESS_EDITION_TEXT = () => "商业计划";
export const ENTERPRISE_EDITION_TEXT = () => "企业计划";
export const PARTNER_PROGRAM_CALLOUT = (
  email: string,
) => `${email} 不在您的组织内。如果您正在为其他人构建此应用，您应该查看我们的合作伙伴计划。`;
export const PARTNER_PROGRAM_CALLOUT_LINK = () =>
  `了解 Appsmith 合作伙伴计划`;
export const NEW_APPLICATION = () => `新建应用程序`;
export const APPLICATIONS = () => `应用程序`;
export const FIXED_APPLICATIONS = () => `经典应用程序`;
export const AI_AGENTS_APPLICATIONS = () => `AI 智能体`;
export const AI_APPLICATION_CARD_LIST_ZERO_STATE = () =>
  `此工作区中没有 AI 智能体。`;
export const AI_AGENT_AUTH_SUBTITLE = () =>
  `使用任何 Google 账户注册。\n 邮箱支持即将推出。`;

export const USER_PROFILE_PICTURE_UPLOAD_FAILED = () =>
  "无法上传显示图片。";
export const UPDATE_USER_DETAILS_FAILED = () =>
  "无法更新用户详细信息。";
export const USER_DISPLAY_PICTURE_FILE_INVALID = () =>
  "文件内容似乎不是图片。请验证。";
export const USER_DISPLAY_NAME_CHAR_CHECK_FAILED = () =>
  "除 .'- 外不允许使用特殊字符";
export const USER_DISPLAY_NAME_PLACEHOLDER = () => "显示名称";
export const USER_DISPLAY_PICTURE_PLACEHOLDER = () => "显示图片";
export const USER_EMAIL_PLACEHOLDER = () => "邮箱";
export const USER_RESET_PASSWORD = () => "重置密码";

export const CREATE_PASSWORD_RESET_SUCCESS = () => `您的密码已设置`;
export const CREATE_PASSWORD_RESET_SUCCESS_LOGIN_LINK = () => `登录`;

export const FORGOT_PASSWORD_PAGE_LOGIN_LINK = () => `返回登录`;
export const ADD_API_TO_PAGE_SUCCESS_MESSAGE = (actionName: string) =>
  `${actionName} API 已添加到页面`;
export const INPUT_WIDGET_DEFAULT_VALIDATION_ERROR = () => `无效输入`;

export const AUTOFIT_ALL_COLUMNS = () => `自动调整所有列`;
export const AUTOFIT_THIS_COLUMN = () => `自动调整此列`;
export const AUTOFIT_COLUMN = () => `自动调整列`;

export const DATE_WIDGET_DEFAULT_VALIDATION_ERROR = () => "日期超出范围";

export const TIMEZONE = () => `时区`;
export const ENABLE_TIME = () => `启用时间`;

export const EDIT_APP = () => `编辑应用`;
export const FORK_APP = () => `Fork 应用`;
export const SIGN_IN = () => `登录`;
export const SHARE_APP = () => `分享应用`;
export const ALL_APPS = () => `所有应用`;
export const KNOW_MORE = () => "了解更多";

export const EDITOR_HEADER = {
  saving: () => "保存中",
  saveFailed: () => "保存失败",
  share: () => "分享",
  previewTooltip: {
    text: () => "预览",
    shortcut: () => "P",
  },
};

// Homepage
export const CREATE_NEW_APPLICATION = () => `新建`;
export const SEARCH_APPS = () => `搜索应用...`;
export const GETTING_STARTED = () => `入门指南`;
export const WORKSPACES_HEADING = () => `工作区`;
export const CREATE_A_NEW_WORKSPACE = () => `创建新工作区`;
export const WELCOME_TOUR = () => `欢迎导览`;
export const NO_APPS_FOUND = () =>
  `哎呀！这个名字听起来不熟悉！`;
export const APPLICATION_CARD_LIST_ZERO_STATE = () =>
  `此工作区中没有应用程序。`;
export const NEW_APPLICATION_CARD_LIST_ZERO_STATE = () =>
  `此工作区中没有新应用程序。`;
export const TRY_GUIDED_TOUR = () => `尝试引导导览`;
export const JOIN_OUR_DISCORD = () => `加入我们的 Discord`;
export const WHATS_NEW = () => `有什么新功能？`;
export const WORKSPACE_ACTION_BUTTON = () => "新建";
export const NEW_APP = () => "应用程序";
export const NEW_APP_FROM_TEMPLATE = () => "模板";
export const NO_WORKSPACE_HEADING = () => "糟糕！未找到工作区";
export const NO_WORKSPACE_DESCRIPTION = () =>
  "您可以在左侧边栏找到工作区列表，尝试选择其中一个来访问工作区。";

// Lightning menu
export const LIGHTNING_MENU_DATA_API = () => `使用来自 API 的数据`;
export const LIGHTNING_MENU_DATA_QUERY = () => `使用来自查询的数据`;
export const LIGHTNING_MENU_DATA_TOOLTIP = () => `快速开始数据绑定`;
export const LIGHTNING_MENU_DATA_WIDGET = () => `使用来自组件的数据`;
export const LIGHTNING_MENU_QUERY_CREATE_NEW = () => `创建新查询`;
export const LIGHTNING_MENU_API_CREATE_NEW = () => `创建新 API`;

export const LIGHTNING_MENU_OPTION_TEXT = () => `纯文本`;
export const LIGHTNING_MENU_OPTION_JS = () => `编写 JS`;
export const LIGHTNING_MENU_OPTION_HTML = () => `编写 HTML`;
export const CHECK_REQUEST_BODY = () =>
  `请检查您的请求配置以进行调试`;
export const DONT_SHOW_THIS_AGAIN = () => `不再显示`;

export const TABLE_FILTER_COLUMN_TYPE_CALLOUT = () =>
  `更改列数据类型以查看筛选运算符`;

export const SAVE_HOTKEY_TOASTER_MESSAGE = () =>
  "不用担心保存，我们已经为您处理好了！";

export const WIDGET_SIDEBAR_TITLE = () => `组件`;
export const WIDGET_SIDEBAR_CAPTION = () =>
  `拖拽组件并将其放到画布上`;
export const GOOGLE_RECAPTCHA_KEY_ERROR = () =>
  `Google reCAPTCHA 令牌生成失败！请检查 reCAPTCHA 站点密钥。`;
export const GOOGLE_RECAPTCHA_DOMAIN_ERROR = () =>
  `Google reCAPTCHA 令牌生成失败！请检查允许的域名。`;

export const SERVER_API_TIMEOUT_ERROR = () =>
  `Appsmith 服务器响应时间过长。请稍后再试`;
export const DEFAULT_ERROR_MESSAGE = () => `发生了意外错误`;
export const REMOVE_FILE_TOOL_TIP = () => "移除上传";
export const ERROR_FILE_TOO_LARGE = (fileSize: string) =>
  `文件大小应小于 ${fileSize}！`;
export const ERROR_DATEPICKER_MIN_DATE = () =>
  `最小日期不能大于当前组件值`;
export const ERROR_DATEPICKER_MAX_DATE = () =>
  `最小日期不能大于当前组件值`;
export const ERROR_WIDGET_DOWNLOAD = (err: string) => `下载失败。${err}`;
export const ERROR_PLUGIN_ACTION_EXECUTE = (actionName: string) =>
  `${actionName} 执行失败`;
export const ACTION_EXECUTION_CANCELLED = (actionName: string) =>
  `${actionName} 已取消`;
export const ERROR_FAIL_ON_PAGE_LOAD_ACTIONS = () =>
  `页面加载期间执行操作失败`;
export const ERROR_ACTION_EXECUTE_FAIL = (actionName: string) =>
  `${actionName} 操作返回了错误响应`;
export const ACTION_MOVE_SUCCESS = (actionName: string, pageName: string) =>
  `${actionName} 操作已成功移动到页面 ${pageName}`;
export const ERROR_ACTION_MOVE_FAIL = (actionName: string) =>
  `移动操作 ${actionName} 时出错`;
export const ACTION_COPY_SUCCESS = (actionName: string, pageName: string) =>
  `${actionName} 操作已成功复制${pageName.length > 0 ? "到页面 " + pageName : ""}`;
export const ERROR_ACTION_COPY_FAIL = (actionName: string) =>
  `复制操作 ${actionName} 时出错`;
export const ERROR_ACTION_RENAME_FAIL = (actionName: string) =>
  `无法将操作名称更新为 ${actionName}`;

// Action Names Messages
export const ACTION_NAME_PLACEHOLDER = (type: string) =>
  `${type} 的名称（驼峰命名）`;
export const ACTION_INVALID_NAME_ERROR = () => "请输入有效名称";
export const ACTION_NAME_CONFLICT_ERROR = (name: string) =>
  `${name} 已被使用或是保留关键字。`;
export const ENTITY_EXPLORER_ACTION_NAME_CONFLICT_ERROR = (name: string) =>
  `${name} 已被使用。`;

export const ACTION_ID_NOT_FOUND_IN_URL =
  "URL 中未找到正确的 API id 或 Query id。";
export const JS_OBJECT_ID_NOT_FOUND_IN_URL =
  "URL 中未找到正确的 JS Object id。";

export const DATASOURCE_CREATE = (dsName: string) =>
  `${dsName} 数据源已创建`;
export const DATASOURCE_DELETE = (dsName: string) =>
  `${dsName} 数据源已成功删除`;
export const DATASOURCE_UPDATE = (dsName: string) =>
  `${dsName} 数据源已成功更新`;
export const DATASOURCE_VALID = (dsName: string) =>
  `${dsName} 数据源有效`;
export const EDIT_DATASOURCE = () => "编辑配置";
export const SAVE_DATASOURCE = () => "保存 URL";
export const EDIT_DATASOURCE_TOOLTIP = () => "编辑数据源";
export const SAVE_DATASOURCE_TOOLTIP = () => "将 URL 保存为数据源";
export const SAVE_DATASOURCE_MESSAGE = () =>
  "将 URL 保存为数据源以访问身份验证设置";
export const EDIT_DATASOURCE_MESSAGE = () =>
  "编辑数据源以访问身份验证设置";
export const OAUTH_ERROR = () => "OAuth 错误";
export const OAUTH_2_0 = () => "OAuth 2.0";
export const ENABLE = () => "启用";
export const UPGRADE = () => "升级";
export const EDIT = () => "编辑";
export const CONFIGURE = () => "配置";
export const UNEXPECTED_ERROR = () => "发生了意外错误";
export const EXPECTED_ERROR = () => "发生了错误";
export const NO_DATASOURCE_FOR_QUERY = () =>
  `看起来您没有任何数据源来创建查询`;
export const ACTION_EDITOR_REFRESH = () => "刷新";
export const INVALID_FORM_CONFIGURATION = () => "无效的表单配置";
export const ACTION_RUN_BUTTON_MESSAGE_FIRST_HALF = () => "🙌 点击";
export const ACTION_RUN_BUTTON_MESSAGE_SECOND_HALF = () =>
  "在添加查询后";
export const CREATE_NEW_DATASOURCE = () => "创建数据源";
export const CREATE_NEW_DATASOURCE_DATABASE_HEADER = () => "数据库";
export const CREATE_NEW_DATASOURCE_MOST_POPULAR_HEADER = () => "最受欢迎";
export const CREATE_NEW_DATASOURCE_REST_API = () => "REST API";
export const SAMPLE_DATASOURCES = () => "示例数据源";
export const SAMPLE_DATASOURCE_SUBHEADING = () =>
  "如果您没有用于测试的数据源，请使用示例数据源";
export const EDIT_DS_CONFIG = () => "编辑数据源配置";
export const NOT_FOUND = () => "未找到";
export const CREATE_NEW_DATASOURCE_AUTHENTICATED_REST_API = () =>
  "已认证的 API";
export const CREATE_NEW_DATASOURCE_GRAPHQL_API = () => "GraphQL API";
export const CREATE_NEW_API_SECTION_HEADER = () => "API";
export const CREATE_NEW_SAAS_SECTION_HEADER = () => "SaaS 集成";
export const CREATE_NEW_AI_SECTION_HEADER = () => "AI 集成";
export const CONNECT_A_DATASOURCE_HEADING = () => "连接数据源";
export const CONNECT_A_DATASOURCE_SUBHEADING = () =>
  "选择示例数据源或连接您自己的";
export const SEARCH_FOR_DATASOURCES = () => "搜索数据源";
export const EMPTY_SEARCH_DATASOURCES_TITLE = () => "未找到结果";
export const EMPTY_SEARCH_DATASOURCES_DESCRIPTION = () =>
  "请使用不同的搜索词重试";

export const ERROR_EVAL_ERROR_GENERIC = () =>
  `评估应用程序时发生意外错误`;

export const ERROR_EVAL_TRIGGER = (message: string) =>
  `评估触发器时发生错误：${message}`;

export const WIDGET_COPY = (widgetName: string) => `已复制 ${widgetName}`;
export const ERROR_WIDGET_COPY_NO_WIDGET_SELECTED = () =>
  `请选择要复制的组件`;
export const ERROR_WIDGET_COPY_NOT_ALLOWED = () =>
  `无法复制此选定的组件。`;
export const WIDGET_CUT = (widgetName: string) => `已剪切 ${widgetName}`;
export const ERROR_WIDGET_CUT_NO_WIDGET_SELECTED = () =>
  `请选择要剪切的组件`;
export const ERROR_WIDGET_CUT_NOT_ALLOWED = () =>
  `无法剪切此选定的组件。`;
export const ERROR_PASTE_ANVIL_LAYOUT_SYSTEM_CONFLICT = () =>
  `使用 Anvil α 制作的应用与经典布局系统的组件不兼容`;
export const ERROR_PASTE_FIXED_LAYOUT_SYSTEM_CONFLICT = () =>
  `使用经典布局系统的应用与 Anvil α 组件不兼容`;
export const SELECT_ALL_WIDGETS_MSG = () =>
  `此页面中的所有组件（包括模态框）已被选中`;
export const ERROR_ADD_WIDGET_FROM_QUERY = () => `添加组件失败`;

export const REST_API_AUTHORIZATION_SUCCESSFUL = () =>
  "授权成功！";
export const REST_API_AUTHORIZATION_FAILED = () =>
  "授权失败。请检查您的详细信息或重试。";
// Todo: improve this for appsmith_error error message
export const REST_API_AUTHORIZATION_APPSMITH_ERROR = () =>
  "出现了问题。";

export const OAUTH_AUTHORIZATION_SUCCESSFUL = "授权成功！";
export const OAUTH_AUTHORIZATION_FAILED =
  "授权失败。请检查您的详细信息或重试。";
// Todo: improve this for appsmith_error error message
export const OAUTH_AUTHORIZATION_APPSMITH_ERROR = "出现了问题。";
export const OAUTH_APPSMITH_TOKEN_NOT_FOUND = "未找到 Appsmith 令牌";

export const GSHEET_AUTHORIZATION_ERROR =
  "授权失败，要继续使用此数据源，请立即授权。";
export const GSHEET_FILES_NOT_SELECTED =
  "数据源无法访问任何文件，请授权 Google Sheets 以使用此数据源";
export const FILES_NOT_SELECTED_EVENT = () => "未选择文件";

export const LOCAL_STORAGE_QUOTA_EXCEEDED_MESSAGE = () =>
  "在 localStorage 中保存密钥时出错。您已超过允许的存储大小限制";
export const LOCAL_STORAGE_NO_SPACE_LEFT_ON_DEVICE_MESSAGE = () =>
  "在 localStorage 中保存密钥时出错。您的磁盘空间已用完";
export const LOCAL_STORAGE_NOT_SUPPORTED_APP_MIGHT_NOT_WORK_AS_EXPECTED = () =>
  "您的设备不支持 LocalStorage。包括 Appsmith 存储在内的一些功能将无法工作。";

export const OMNIBAR_PLACEHOLDER = () =>
  `搜索组件、查询或创建新项`;
export const OMNIBAR_PLACEHOLDER_NAV = () => "搜索组件和查询";
export const CREATE_NEW_OMNIBAR_PLACEHOLDER = () =>
  "创建新查询、API 或 JS 对象";
export const HELPBAR_PLACEHOLDER = () => "搜索";
export const NO_SEARCH_DATA_TEXT = () => "未找到结果";

export const WIDGET_BIND_HELP = () =>
  "在从组件获取输入时遇到问题？";

export const BACK_TO_HOMEPAGE = () => "返回首页";

// error pages
export const PAGE_NOT_FOUND_TITLE = () => "404";
export const PAGE_NOT_FOUND = () => "页面未找到";
export const PAGE_SERVER_TIMEOUT_ERROR_CODE = () => "504";
export const PAGE_SERVER_TIMEOUT_TITLE = () =>
  "Appsmith 服务器响应时间过长";
export const PAGE_SERVER_TIMEOUT_DESCRIPTION = () =>
  `请稍后重试`;
export const PAGE_CLIENT_ERROR_TITLE = () => "糟糕，出现了问题！";
export const PAGE_CLIENT_ERROR_DESCRIPTION = () =>
  "这很尴尬，请联系 Appsmith 支持获取帮助";

export const PAGE_SERVER_UNAVAILABLE_ERROR_CODE = () => "503";

// Modules
export const CONVERT_MODULE_CTA_TEXT = () => "创建模块";
export const CONVERT_MODULE_TO_NEW_PKG_OPTION = () => "添加到新包";
export const PACKAGE_UPGRADING_ACTION_STATUS = (action: string) =>
  `在包引用更新时，您无法 ${action}。请等待更新完成。`;

// cloudHosting used in EE
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const PAGE_SERVER_UNAVAILABLE_TITLE = (cloudHosting: boolean) =>
  "Appsmith 服务器不可用";

export const PAGE_SERVER_UNAVAILABLE_DESCRIPTION = () =>
  "请稍后重试";

export const PAGE_SERVER_UNAVAILABLE_ERROR_MESSAGES = (
  cloudHosting: boolean,
): PageErrorMessageProps[] => {
  if (cloudHosting) {
    return [
      {
        text: "如果问题持续存在，请联系客户支持",
        links: [
          {
            from: 40,
            to: 56,
            href: "mailto: support@appsmith.com?subject=Appsmith 503 Server Error",
          },
        ],
        addNewLine: true,
      },
    ];
  } else {
    return [
      {
        text: "如果问题持续存在，请联系您的管理员",
        addNewLine: true,
      },
      {
        text: "您可以在此处找到有关如何调试和访问日志的更多信息",
        links: [
          {
            from: 66,
            to: 70,
            href: "https://docs.appsmith.com/learning-and-resources/how-to-guides/how-to-get-container-logs",
          },
        ],
        addNewLine: true,
      },
      {
        text: "可以在此处快速查看服务器日志",
        links: [
          {
            from: 46,
            to: 50,
            href: "/supervisor/logtail/backend",
          },
        ],
      },
    ];
  }
};

// comments
export const POST = () => "发布";
export const CANCEL = () => "取消";
export const REMOVE = () => "移除";
export const CREATE = () => "创建";

// Showcase Carousel
export const NEXT = () => "下一步";
export const BACK = () => "返回";
export const SKIP = () => "跳过";

// Debugger
export const CLICK_ON = () => "🙌 点击 ";
export const PRESS = () => "🎉 按 ";
export const OPEN_THE_DEBUGGER = () => " 显示/隐藏调试器";
export const DEBUGGER_QUERY_RESPONSE_SECOND_HALF = () =>
  " 在调试器中查看更多信息";
export const LOGS_FILTER_OPTION_ALL = () => "显示所有日志";
export const LOGS_FILTER_OPTION_ERROR = () => "错误日志";
export const LOGS_FILTER_OPTION_CONSOLE = () => "控制台日志";
export const LOGS_FILTER_OPTION_SYSTEM = () => "系统日志";
export const NO_LOGS = () => "没有日志可显示";
export const NO_ERRORS = () => "这里没有问题的迹象！";
export const DEBUGGER_ERRORS = () => "代码检查";
export const DEBUGGER_RESPONSE = () => "响应";
export const DEBUGGER_HEADERS = () => "请求头";
export const DEBUGGER_LOGS = () => "日志";
export const DEBUGGER_STATE = () => "状态";

export const INSPECT_ENTITY = () => "检查实体";
export const INSPECT_ENTITY_BLANK_STATE = () => "选择要检查的实体";
export const VALUE_IS_INVALID = (propertyPath: string) =>
  `${propertyPath} 处的值无效`;
export const ACTION_CONFIGURATION_UPDATED = () => "配置已更新";
export const WIDGET_PROPERTIES_UPDATED = () => "组件属性已更新";
export const EMPTY_RESPONSE_FIRST_HALF = () => "🙌 点击";
export const EMPTY_RESPONSE_LAST_HALF = () => "获取响应";
export const EMPTY_RESPONSE_RUN = () => "点击'运行'获取响应";
export const EMPTY_JS_RESPONSE_LAST_HALF = () =>
  "查看所选函数的响应";
export const INVALID_EMAIL = () => "请输入有效邮箱";
export const DEBUGGER_INTERCOM_TEXT = (text: string) =>
  `您好，\n我在 Appsmith 上遇到以下错误，您能帮助我吗？\n\n${text}`;
export const DEBUGGER_TRIGGER_ERROR = (propertyName: string) =>
  `评估触发器 ${propertyName} 时发生错误`;

export const TROUBLESHOOT_ISSUE = () => "排查问题";
export const DEBUGGER_OPEN_DOCUMENTATION = () => "打开文档";
export const DEBUGGER_SEARCH_SNIPPET = () => "浏览代码片段";
export const DEBUGGER_APPSMITH_SUPPORT = () => "获取 Appsmith 支持";

//action creator menu
export const NO_ACTION = () => `无操作`;
export const EXECUTE_A_QUERY = () => `执行查询`;
export const NAVIGATE_TO = () => `导航到`;
export const SHOW_ALERT = () => `显示提示`;
export const SHOW_MODAL = () => `显示模态框`;
export const CLOSE_MODAL = () => `关闭模态框`;
export const CLOSE = () => `关闭`;
export const STORE_VALUE = () => `存储值`;
export const REMOVE_VALUE = () => `移除值`;
export const CLEAR_STORE = () => `清空存储`;
export const DOWNLOAD = () => `下载`;
export const COPY_TO_CLIPBOARD = () => `复制到剪贴板`;
export const RESET_WIDGET = () => `重置组件`;
export const EXECUTE_JS_FUNCTION = () => `执行 JS 函数`;
export const SET_INTERVAL = () => `设置间隔`;
export const CLEAR_INTERVAL = () => `清除间隔`;
export const GET_GEO_LOCATION = () => `获取地理位置`;
export const WATCH_GEO_LOCATION = () => `监听地理位置`;
export const STOP_WATCH_GEO_LOCATION = () => `停止监听地理位置`;
export const POST_MESSAGE = () => `发送消息`;
export const LOGOUT_USER = () => `登出用户`;

//js actions
export const JS_ACTION_COPY_SUCCESS = (actionName: string, pageName: string) =>
  `${actionName} copied to page ${pageName} successfully`;
export const ERROR_JS_ACTION_COPY_FAIL = (actionName: string) =>
  `Error while copying ${actionName}`;
export const JS_ACTION_DELETE_SUCCESS = (actionName: string) =>
  `${actionName} deleted successfully`;
export const JS_ACTION_MOVE_SUCCESS = (actionName: string, pageName: string) =>
  `${actionName} moved to page ${pageName} successfully`;
export const ERROR_JS_ACTION_MOVE_FAIL = (actionName: string) =>
  `Error while moving ${actionName}`;
export const ERROR_JS_COLLECTION_RENAME_FAIL = (actionName: string) =>
  `Unable to update JS collection name to ${actionName}`;
export const PARSE_JS_FUNCTION_ERROR = (message: string) =>
  `Syntax error: ${message}`;

export const EXECUTING_FUNCTION = () => `正在执行函数`;
export const UPDATING_JS_COLLECTION = () => `更新中...`;
export const EMPTY_JS_OBJECT = () =>
  `没有内容可显示，编写一些代码以获取响应`;
export const EXPORT_DEFAULT_BEGINNING = () =>
  `使用 export default 开始对象`;
export const ACTION_EXECUTION_FAILED = (actionName: string) =>
  `操作 "${actionName}" 已失败。`;
export const CANNOT_GENERATE_SCHEMA = () => "无法生成架构";
export const JS_EXECUTION_TRIGGERED = () => "函数已触发";
export const JS_EXECUTION_SUCCESS = () => "函数已执行";
export const JS_EXECUTION_FAILURE = () => "函数执行失败";
export const JS_EXECUTION_FAILURE_TOASTER = () =>
  "执行函数时发生错误";
export const JS_SETTINGS_ONPAGELOAD = () => "页面加载时运行函数（测试版）";
export const JS_SETTINGS_ONPAGELOAD_SUBTEXT = () =>
  "每次重新加载页面时都会刷新数据";
export const JS_SETTINGS_CONFIRM_EXECUTION = () =>
  "调用函数前请求确认？";
export const JS_SETTINGS_CONFIRM_EXECUTION_SUBTEXT = () =>
  "每次刷新数据前都向用户请求确认";
export const JS_SETTINGS_EXECUTE_TIMEOUT = () =>
  "函数超时（毫秒）";
export const FUNCTION_SETTINGS_HEADING = () => "函数设置";
export const NO_JS_FUNCTIONS = () => "此 JS 对象中没有函数";
export const NO_JS_FUNCTION_TO_RUN = (JSObjectName: string) =>
  `${JSObjectName} 没有函数`;
export const NO_JS_FUNCTION_RETURN_VALUE = (JSFunctionName: string) =>
  `${JSFunctionName} 没有返回任何数据。您是否添加了 return 语句？`;
export const MORE_ON_QUERY_SETTINGS = () => "更多查询设置";

export const REMOVE_CONFIRM_BEFORE_CALLING_HEADING = () =>
  `移除"调用前确认" `;
export const REMOVE_CONFIRM_BEFORE_CALLING_DESCRIPTION =
  () => `关闭此设置后，您将无法撤销或再次打开此设置，因为它已被弃用。您确定要继续吗？`;

// Import/Export Application features
export const ERROR_IMPORTING_APPLICATION_TO_WORKSPACE = () =>
  "导入应用程序时出错。未找到工作区";
export const IMPORT_APPLICATION_MODAL_TITLE = () => "导入应用程序";
export const IMPORT_APPLICATION_MODAL_LABEL = () =>
  "您想从哪里导入应用程序？";
export const IMPORT_APP_FROM_FILE_TITLE = () => "从文件导入";
export const UPLOADING_JSON = () => "正在上传 JSON 文件";
export const UPLOADING_APPLICATION = () => "正在上传应用程序";
export const IMPORT_APP_FROM_GIT_TITLE = (isBeta: boolean = true) =>
  `从 Git 仓库导入 ${isBeta ? "（测试版）" : ""}`;
export const IMPORT_APP_FROM_FILE_MESSAGE = () =>
  "拖放文件或从计算机上传";
export const IMPORT_APP_FROM_GIT_MESSAGE = () =>
  "使用 SSH URL 从 Git 仓库导入";
export const IMPORT_FROM_GIT_REPOSITORY = () => "从 Git 仓库导入";
export const RECONNECT_MISSING_DATASOURCE_CREDENTIALS = () =>
  "重新连接缺失的数据源凭据";
export const RECONNECT_MISSING_DATASOURCE_CREDENTIALS_DESCRIPTION = () =>
  "请仔细填写，否则应用程序将无法正常运行";
export const RECONNECT_MISSING_DATASOURCE_CREDENTIALS_DESCRIPTION_FOR_AGENTS =
  () => "通过集成所需的数据源确保您的智能体已准备就绪。";
export const RECONNECT_DATASOURCE_SUCCESS_MESSAGE1 = () =>
  "这些数据源已成功导入！";
export const RECONNECT_DATASOURCE_SUCCESS_MESSAGE2 = () =>
  "请填写缺失的数据源";
export const ADD_MISSING_DATASOURCES = () => "添加缺失的数据源";
export const SKIP_TO_APPLICATION_TOOLTIP_HEADER = () =>
  "此操作不可逆。";
export const SKIP_TO_APPLICATION_TOOLTIP_DESCRIPTION = () =>
  `跳过此步骤，稍后配置数据源`;
export const SKIP_TO_APPLICATION = () => "前往应用程序";
export const SKIP_TO_APPLICATION_FOR_AGENTS = () => "前往智能体";
export const SKIP_CONFIGURATION = () => "跳过配置";
export const SELECT_A_METHOD_TO_ADD_CREDENTIALS = () =>
  "选择添加凭据的方法";
export const DELETE_CONFIRMATION_MODAL_TITLE = () => `您确定吗？`;
export const DELETE_CONFIRMATION_MODAL_SUBTITLE = (
  name?: string | null,
  entityType?: string,
) =>
  `您想从此${entityType === "Application" ? "应用程序" : "工作区"}中移除 ${name}`;
export const PARSING_ERROR = () =>
  "语法错误：无法解析代码，请检查错误日志以进行调试";
export const PARSING_WARNING = () =>
  "代码检查错误：请在使用这些函数之前解决代码检查错误";
export const JS_FUNCTION_CREATE_SUCCESS = () =>
  "新 JS 函数已成功添加";
export const JS_FUNCTION_UPDATE_SUCCESS = () =>
  "JS 函数已成功更新";
export const JS_FUNCTION_DELETE_SUCCESS = () =>
  "JS 函数已成功删除";
export const JS_OBJECT_BODY_INVALID = () => "无法解析 JS 对象";
export const JS_ACTION_EXECUTION_ERROR = (jsFunctionName: string) =>
  `尝试执行 ${jsFunctionName} 时发生错误，请检查错误日志以进行调试`;
//Editor Page
export const EDITOR_HEADER_SAVE_INDICATOR = () => "已保存";

//Import Application Succesful
export const IMPORT_APP_SUCCESSFUL = () => "应用程序已成功导入";
//Unable to import application in workspace
export const UNABLE_TO_IMPORT_APP = () =>
  "无法在工作区中导入应用";

export const ERROR_IN_EXPORTING_APP = () =>
  "导出应用时出错，请重试。";

// 撤销/重做
export const WIDGET_REMOVED = (widgetName: string) =>
  `${widgetName} 已被移除`;
export const WIDGET_ADDED = (widgetName: string) =>
  `${widgetName} 已恢复`;
export const BULK_WIDGET_REMOVED = (widgetName: string) =>
  `${widgetName} 个组件已被移除`;
export const BULK_WIDGET_ADDED = (widgetName: string) =>
  `${widgetName} 个组件已恢复`;

export const ACTION_CONFIGURATION_CHANGED = (name: string) =>
  `${name} 的配置已更改`;

// 从数据库生成页面的消息

export const UNSUPPORTED_PLUGIN_DIALOG_TITLE = () =>
  `我们无法从此数据源自动生成页面`;

export const UNSUPPORTED_PLUGIN_DIALOG_SUBTITLE = () =>
  `您可以使用我们的拖放构建器继续构建您的应用`;
export const UNSUPPORTED_PLUGIN_DIALOG_MAIN_HEADING = () =>
  `自动生成出现问题`;

export const BUILD_FROM_SCRATCH_ACTION_SUBTITLE = () =>
  "从零开始，创建您自己的自定义界面";

export const BUILD_FROM_SCRATCH_ACTION_TITLE = () => "使用拖放方式构建";

export const GENERATE_PAGE_ACTION_TITLE = () => "根据数据生成页面";

export const GENERATE_PAGE_FORM_TITLE = () =>
  "基于您的数据生成页面";
export const GENERATE_PAGE_FORM_SUB_TITLE = () =>
  "使用您数据源的结构自动生成一个简单的 CRUD 页面。";

export const GEN_CRUD_SUCCESS_MESSAGE = () =>
  "太棒了！您的应用已准备就绪，可以使用了。";
export const GEN_CRUD_INFO_DIALOG_TITLE = () => "它是如何工作的？";
export const GEN_CRUD_INFO_DIALOG_SUBTITLE = () =>
  "CRUD 页面由所选数据源自动生成。您可以使用表单修改数据。由于所有数据均已连接，您可以添加更多查询并修改绑定。";
export const GEN_CRUD_COLUMN_HEADER_TITLE = () => "已获取列标题";
export const GEN_CRUD_NO_COLUMNS = () => "未找到任何列";
export const GEN_CRUD_DATASOURCE_DROPDOWN_LABEL = () => "选择数据源";
export const GEN_CRUD_TABLE_HEADER_LABEL = () => "表格标题行索引";
export const GEN_CRUD_TABLE_HEADER_TOOLTIP_DESC = () =>
  "表格中列标题所在的行索引";

// 右侧面板 - 动作
export const SEE_CONNECTED_ENTITIES = () => "查看所有关联实体";
export const INCOMING_ENTITIES = () => "传入实体";
export const NO_INCOMING_ENTITIES = () => "无传入实体";
export const OUTGOING_ENTITIES = () => "传出实体";
export const NO_OUTGOING_ENTITIES = () => "无传出实体";
export const NO_CONNECTIONS = () => "此处无可显示的连接";
export const BACK_TO_CANVAS = () => "返回画布";
export const SUGGESTED_WIDGET_DESCRIPTION = () =>
  "这将在画布上添加一个新组件。";
export const ADD_NEW_WIDGET = () => "添加组件";
export const SUGGESTED_WIDGETS = () => "推荐组件";
export const SUGGESTED_WIDGET_TOOLTIP = () => "添加到画布";
export const WELCOME_TOUR_STICKY_BUTTON_TEXT = () => "下一步任务";
export const BINDING_SECTION_LABEL = () => "数据绑定";
export const ADD_NEW_WIDGET_SUB_HEADING = () =>
  "选择您希望展示数据的方式。";
export const CONNECT_EXISTING_WIDGET_LABEL = () => "选择一个组件";
export const CONNECT_EXISTING_WIDGET_SUB_HEADING = () =>
  "替换现有组件的数据";
export const NO_EXISTING_WIDGETS = () => "在新组件中显示数据";
export const BINDING_WALKTHROUGH_TITLE = () => "展示您的数据";
export const BINDING_WALKTHROUGH_DESC = () =>
  "您可以替换页面中已有组件的数据，也可以选择一个新组件来展示数据。";
export const BINDINGS_DISABLED_TOOLTIP = () =>
  "当您的查询返回成功响应后，即可展示数据。";

// 数据源面板
export const EMPTY_ACTIVE_DATA_SOURCES = () => "未找到活跃的数据源。";

// 数据源结构

export const SCHEMA_NOT_AVAILABLE = () =>
  "我们无法为此数据源显示结构";
export const TABLE_NOT_FOUND = () => "未找到表格。";
export const DATASOURCE_STRUCTURE_INPUT_PLACEHOLDER_TEXT = (name: string) =>
  `在 ${name} 中搜索表格`;
export const SCHEMA_LABEL = () => "结构";
export const STRUCTURE_NOT_FETCHED = () =>
  "我们无法获取数据库的结构。";
export const TEST_DATASOURCE_AND_FIX_ERRORS = () =>
  "测试数据源并修复错误。";
export const LOADING_SCHEMA = () => "正在加载结构...";
export const SCHEMA_WALKTHROUGH_TITLE = () => "快速查询数据";
export const SCHEMA_WALKTHROUGH_DESC = () =>
  "从数据库表中选择一个模板，快速创建您的第一个查询。";
export const SUGGESTED_TAG = () => "推荐";

// 结构 - 查看模式

export const DATASOURCE_VIEW_DATA_TAB = () => "查看数据";
export const DATASOURCE_CONFIGURATIONS_TAB = () => "配置";
export const DATASOURCE_NO_RECORDS_TO_SHOW = () => "无数据记录可显示";

// Git 同步
export const CONNECTED_TO_GIT = () => "已连接到 Git";

export const GIT_DISCONNECT_POPUP_TITLE = () =>
  `这将断开此应用与 Git 仓库的连接`;

export const GIT_DISCONNECT_POPUP_SUBTITLE = () =>
  `此应用将不再显示 Git 相关功能`;
export const GIT_DISCONNECT_POPUP_MAIN_HEADING = () => `您确定吗？`;

export const CONFIGURE_GIT = () => "配置 Git";
export const IMPORT_APP = () => "通过 Git 导入应用";
export const SETTINGS_GIT = () => "设置";
export const IMPORT_APP_CTA = () => "导入应用";

export const GIT_CONNECTION = () => "Git 连接";
export const GIT_IMPORT = () => "Git 导入";
export const MERGE = () => "合并";
export const GIT_SETTINGS = () => "Git 设置";
export const CONNECT_TO_GIT = () => "连接到 Git 仓库";
export const CONNECT_TO_GIT_SUBTITLE = () =>
  "切换分支、提交更改并部署您的应用";
export const REMOTE_URL = () => "远程 URL";
export const REMOTE_URL_INFO = () =>
  `创建一个空的 Git 仓库，并在此粘贴远程 URL。`;
export const IMPORT_URL_INFO = () => `在此处粘贴远程 URL：`;
export const REMOTE_URL_VIA = () => "远程 URL 来源";

export const USER_PROFILE_SETTINGS_TITLE = () => "用户设置";
export const GIT_USER_SETTINGS_TITLE = () => "Git 作者";

export const USE_DEFAULT_CONFIGURATION = () => "使用默认配置";
export const AUTHOR_NAME_ONLY = () => "姓名";
export const AUTHOR_EMAIL_ONLY = () => "邮箱";
export const AUTHOR_NAME = () => "作者姓名";
export const AUTHOR_EMAIL = () => "作者邮箱";
export const AUTHOR_NAME_CANNOT_BE_EMPTY = () => "作者姓名不能为空";
export const AUTHOR_EMAIL_CANNOT_BE_EMPTY = () =>
  "作者邮箱不能为空";

export const NAME_YOUR_NEW_BRANCH = () => "为新分支命名";
export const SWITCH_BRANCHES = () => "切换分支";

export const DOCUMENTATION = () => "文档";
export const DOCUMENTATION_TOOLTIP = () => "在新标签页中打开文档";
export const CONNECT = () => "连接";
export const LATEST_DP_TITLE = () => "最新部署预览";
export const LATEST_DP_SUBTITLE = () => "上次部署";
export const CHECK_DP = () => "查看";
export const DEPLOY_TO_CLOUD = () => "部署到云端";
export const DEPLOY_WITHOUT_GIT = () =>
  "在不使用版本控制的情况下部署您的应用";
export const COMMIT_CHANGES = () => "提交更改";
export const COMMIT_TO = () => "提交至";
export const COMMIT_AND_PUSH = () => "提交并推送";
export const PULL_CHANGES = () => "拉取更改";
export const REGENERATE_SSH_KEY = (keyType: string, keySize: number) =>
  `重新生成 ${keyType} ${keySize} 密钥`;
export const GENERATE_SSH_KEY = (keyType: string, keySize: number) =>
  `${keyType} ${keySize} 密钥`;
export const SSH_KEY_PLATFORM = (name: string) => ` (${name})`;
export const SSH_KEY = () => "SSH 密钥";
export const COPY_SSH_KEY = () => "复制 SSH 密钥";
export const SSH_KEY_GENERATED = () => "SSH 密钥已生成";
export const REGENERATE_KEY_CONFIRM_MESSAGE = () =>
  "这可能会导致应用中断。此密钥也需要在您的 Git 仓库中更新！";
export const DEPLOY_KEY_USAGE_GUIDE_MESSAGE = () =>
  "请将此密钥粘贴到您的仓库设置中，并授予写入权限。";
export const COMMITTING_AND_PUSHING_CHANGES = () =>
  "正在提交并推送更改...";
export const DISCARDING_AND_PULLING_CHANGES = () =>
  "正在丢弃并拉取更改...";
export const DISCARD_SUCCESS = () => "已成功丢弃更改。";
export const DISCARD_AND_PULL_SUCCESS = () => "已成功从远程拉取。";

export const IS_MERGING = () => "正在合并更改...";

export const MERGE_CHANGES = () => "合并更改";
export const SELECT_BRANCH_TO_MERGE = () => "选择要合并的分支";
export const CONNECT_GIT_BETA = () => "连接 Git（Beta）";
export const RETRY = () => "重试";
export const CREATE_NEW_BRANCH = () => "创建新分支";
export const ERROR_WHILE_PULLING_CHANGES = () => "拉取更改时出错";
export const SUBMIT = () => "提交";
export const GIT_USER_UPDATED_SUCCESSFULLY = () =>
  "Git 用户信息已成功更新";
export const REMOTE_URL_INPUT_PLACEHOLDER = () =>
  "git@example.com:user/repository.git";
export const GIT_COMMIT_MESSAGE_PLACEHOLDER = () => "在此输入提交信息";
export const INVALID_USER_DETAILS_MSG = () => "请输入有效的用户信息";
export const PASTE_SSH_URL_INFO = () =>
  "请输入有效的仓库 SSH 地址";
export const GENERATE_KEY = () => "生成密钥";
export const UPDATE_CONFIG = () => "更新配置";
export const CONNECT_BTN_LABEL = () => "连接";
export const IMPORT_BTN_LABEL = () => "导入";
export const FETCH_GIT_STATUS = () => "正在获取状态...";
export const FETCH_MERGE_STATUS = () => "正在检查是否可合并...";
export const NO_MERGE_CONFLICT = () =>
  "此分支与基础分支无冲突。";
export const MERGE_CONFLICT_ERROR = () => "发现合并冲突！";
export const FETCH_MERGE_STATUS_FAILURE = () => "无法获取合并状态";
export const GIT_UPSTREAM_CHANGES = () =>
  "看起来有上游待处理的更改。我们将拉取这些更改并推送到您的仓库。";
export const GIT_CONFLICTING_INFO = () =>
  "请在您的仓库中手动解决合并冲突。";
export const CANNOT_PULL_WITH_LOCAL_UNCOMMITTED_CHANGES = () =>
  "您有未提交的本地更改。请先提交或丢弃后再拉取远程更改。";
export const CANNOT_MERGE_DUE_TO_UNCOMMITTED_CHANGES = () =>
  "当前分支有未提交的更改。请先提交后再进行合并。";

export const DISCONNECT_SERVICE_SUBHEADER = () =>
  "对此部分的更改可能会影响用户身份验证。请谨慎操作。";
export const DISCONNECT_SERVICE_WARNING = () =>
  "将被移除作为主要的身份验证方式";
export const AUTHENTICATION_METHOD_ENABLED = (methodName: string) => `
  ${methodName} 身份验证已启用
`;

export const REVOKE_EXISTING_REPOSITORIES = () =>
  "撤销现有仓库";
export const REVOKE_EXISTING_REPOSITORIES_INFO = () =>
  "为了给新仓库腾出空间，您可以移除现有的仓库。";
export const CONTACT_SUPPORT = () => "联系支持";
export const CONTACT_SALES_MESSAGE_ON_INTERCOM = (workspaceName: string) =>
  `您好，感谢联系！我们了解到您希望为您的 ${workspaceName} 增加私有仓库数量。请问您需要多少个私有仓库？用途是什么？我们会尽快与您联系。`;
export const REPOSITORY_LIMIT_REACHED = () => "仓库数量已达上限";
export const REPOSITORY_LIMIT_REACHED_INFO = () =>
  "免费用户最多可添加并使用 3 个仓库。如需添加更多，请升级套餐。";
export const APPLICATION_IMPORT_SUCCESS = () =>
  `您的应用已准备就绪，可以使用了。`;
export const APPLICATION_IMPORT_SUCCESS_DESCRIPTION = () =>
  "您的所有数据源均已配置完成，随时可用。";
export const NONE_REVERSIBLE_MESSAGE = () =>
  "此操作不可逆，请谨慎操作。";
export const CONTACT_SUPPORT_TO_UPGRADE = () =>
  "请联系支持团队进行升级。升级后，您可以添加无限数量的私有仓库。";
export const REVOKE_CAUSE_APPLICATION_BREAK = () =>
  "撤销仓库访问权限可能会导致应用无法正常运行。";
export const REVOKE_GIT = () => "撤销访问";
export const DISCONNECT = () => "断开连接";
export const REVOKE = () => "撤销";
export const REVOKE_ACCESS = () => "撤销访问权限";
export const GIT_DISCONNECTION_SUBMENU = () => "Git 连接 > 断开连接";
export const DISCONNECT_FROM_GIT = (name: string) =>
  `将 ${name} 从 Git 断开连接`;
export const GIT_REVOKE_ACCESS = (name: string) => `撤销对 ${name} 的访问权限`;
export const GIT_TYPE_REPO_NAME_FOR_REVOKING_ACCESS = (name: string) =>
  `请在输入框中输入 “${name}” 以撤销访问权限。`;
export const APPLICATION_NAME = () => "应用名称";
export const OPEN_REPO = () => "打开仓库";
export const CONNECTING_REPO = () => "正在连接 Git 仓库";
export const IMPORTING_APP_FROM_GIT = () => "正在从 Git 导入应用";
export const CONFIRM_SSH_KEY = () =>
  "请确保您的 SSH 密钥具有写入权限。";
export const READ_DOCUMENTATION = () => "阅读文档";
export const LEARN_MORE = () => "了解更多";

export const I_UNDERSTAND = () => "我已了解";
export const GIT_NO_UPDATED_TOOLTIP = () => "没有新的更新可推送";

export const FIND_OR_CREATE_A_BRANCH = () => "查找或创建分支";
export const SYNC_BRANCHES = () => "同步分支";

export const CONFLICTS_FOUND = () =>
  "发现冲突。请解决冲突后重新拉取。";
export const UNCOMMITTED_CHANGES = () => "您有未提交的更改";
export const NO_COMMITS_TO_PULL = () =>
  "无可拉取的提交。此分支已与远程仓库同步。";
export const CONFLICTS_FOUND_WHILE_PULLING_CHANGES = () =>
  "拉取更改时发现冲突。";
export const NOT_LIVE_FOR_YOU_YET = () => "此功能尚未对您开放";
export const COMING_SOON = () => "即将推出！";
export const CONNECTING_TO_REPO_DISABLED = () =>
  "连接 Git 仓库功能已禁用";
export const DURING_ONBOARDING_TOUR = () => "在新手引导过程中";
export const MERGED_SUCCESSFULLY = () => "合并成功";
export const DISCARD_CHANGES_WARNING = () =>
  "此操作将用远程最新版本覆盖您的本地更改。";
export const DISCARD_CHANGES = () => "丢弃并拉取";

// GIT DEPLOY begin
export const DEPLOY = () => "部署";
export const DEPLOY_YOUR_APPLICATION = () => "部署您的应用";
export const CHANGES_APP_SETTINGS = () => "应用设置已修改";
export const CHANGES_THEME = () => "主题已修改";
export const CHANGES_SINCE_LAST_DEPLOYMENT = () =>
  "自上次部署以来的更改";
export const CHANGES_ONLY_USER = () => "自上次提交以来的更改";
export const CHANGES_MADE_SINCE_LAST_COMMIT = () =>
  "自上次提交以来所做的更改";
export const CHANGES_ONLY_MIGRATION = () =>
  "自上次提交以来 Appsmith 平台更新产生的更改";
export const CHANGES_USER_AND_MIGRATION = () =>
  "自上次提交以来 Appsmith 平台更新和用户所做的更改";
export const CURRENT_PAGE_DISCARD_WARNING = (page: string) =>
  `当前页面（${page}）在丢弃列表中。`;
export const DISCARD_MESSAGE = () =>
  `某些更改在丢弃后可能会再次出现，这些更改用于支持 Appsmith 的新功能。您可以安全地将它们提交到您的仓库中。`;
// GIT DEPLOY end

// GIT CHANGE LIST begin
export const CHANGES_FROM_APPSMITH = () =>
  "部分更改来自 Appsmith 平台升级。";
export const TRY_TO_PULL = () =>
  "在推送您的更改前，我们将尝试先拉取远程更新。";
export const NOT_PUSHED_YET = () =>
  "以下提交尚未推送到远程仓库。";
// GIT CHANGE LIST end

// GIT DELETE BRANCH begin
export const DELETE = () => "删除";
export const LOCAL_BRANCHES = () => "本地分支";
export const REMOTE_BRANCHES = () => "远程分支";

export const DELETE_BRANCH_SUCCESS = (branchName: string) =>
  `成功删除分支：${branchName}`;

// warnings
export const DELETE_BRANCH_WARNING_CHECKED_OUT = (currentBranchName: string) =>
  `无法删除当前检出的分支。请先切换到其他分支，再删除 ${currentBranchName}。`;
export const DELETE_BRANCH_WARNING_DEFAULT = (defaultBranchName: string) =>
  `无法删除默认分支：${defaultBranchName}`;
// GIT DELETE BRANCH end

// GIT ERRORS begin
export const ERROR_GIT_AUTH_FAIL = () =>
  "请确保已将重新生成的 SSH 密钥添加到仓库，并授予写入权限。";
export const ERROR_GIT_INVALID_REMOTE = () =>
  "远程仓库不存在或无法访问。";
// GIT ERRORS end

// Git Connect V2
export const CHOOSE_A_GIT_PROVIDER_STEP = () => "选择 Git 服务提供商";
export const GENERATE_SSH_KEY_STEP = () => "生成 SSH 密钥";
export const ADD_DEPLOY_KEY_STEP = () => "添加部署密钥";
export const CHOOSE_GIT_PROVIDER_QUESTION = () =>
  "首先，请选择您的 Git 服务提供商";
export const IS_EMPTY_REPO_QUESTION = () =>
  "您是否已有可用于连接的空仓库？";
export const HOW_TO_CREATE_EMPTY_REPO = () => "如何创建新仓库？";
export const IMPORT_APP_IF_NOT_EMPTY = () =>
  "如果您已有连接到 Git 的应用，可以将其导入到当前工作区。";
export const IMPORT_ARTIFACT_IF_NOT_EMPTY = (artifactType: string) =>
  `如果您已有连接到 Git 的 ${artifactType.toLocaleLowerCase()}，可以将其导入到当前工作区。`;
export const I_HAVE_EXISTING_ARTIFACT_REPO = (artifactType: string) =>
  `我已有连接到 Git 的 Appsmith ${artifactType.toLocaleLowerCase()}`;
export const I_HAVE_EXISTING_REPO = () =>
  "我已有连接到 Git 的 Appsmith 应用";
export const ERROR_REPO_NOT_EMPTY_TITLE = () =>
  "您添加的仓库不是空的";
export const ERROR_REPO_NOT_EMPTY_MESSAGE = () =>
  "请创建一个新的空仓库，并在此处提供其远程 SSH URL。我们需要一个空仓库才能继续。";
export const READ_DOCS = () => "阅读文档";
export const COPY_SSH_URL_MESSAGE = () =>
  "要生成 SSH 密钥，请在您的仓库中复制远程 SSH URL 并粘贴到下方输入框中。";
export const REMOTE_URL_INPUT_LABEL = () => "远程 SSH URL";
export const HOW_TO_COPY_REMOTE_URL = () =>
  "如何复制并粘贴 SSH 远程 URL？";
export const ERROR_SSH_KEY_MISCONF_TITLE = () => "SSH 密钥配置错误";
export const ERROR_SSH_KEY_MISCONF_MESSAGE = () =>
  "看起来您的 SSH 密钥尚未添加到仓库中。请返回以下步骤，正确配置您的 SSH 密钥。";
export const ADD_DEPLOY_KEY_STEP_TITLE = () =>
  "添加部署密钥并授予写入权限";
export const HOW_TO_ADD_DEPLOY_KEY = () =>
  "如何在仓库中粘贴 SSH 密钥并授予写入权限？";
export const CONSENT_ADDED_DEPLOY_KEY = () =>
  "我已添加部署密钥并授予写入权限";
export const PREVIOUS_STEP = () => "上一步";
export const GIT_AUTHOR = () => "Git 作者";
export const DISCONNECT_GIT = () => "断开 Git 连接";
export const DISCONNECT_GIT_MESSAGE = () =>
  "此操作不可逆。如需重新连接，您必须连接一个新的空仓库。";
export const GENERATE_DEPLOY_KEY_TITLE = () => "部署密钥";
export const GENERATE_DEPLOY_KEY_MESSAGE = () =>
  "生成一个新的部署密钥。然后，将新密钥添加到您的 Git 仓库以恢复此应用的连接。";
export const GENERATE_DEPLOY_KEY_BTN = () => "生成部署密钥";
export const GENERATE_DEPLOY_KEY_MODAL_TITLE = () => "生成部署密钥";
export const GENERATE_DEPLOY_KEY_MODAL_WAIT_TEXT = () => "正在保存部署密钥...";
export const INVALID_DEPLOY_KEY_WARNING = () =>
  "您当前的部署密钥可能无效或已过期。请尝试在下方生成新密钥并添加到您的 Git 仓库中。";
export const AUTOCOMMIT = () => "自动提交";
export const AUTOCOMMIT_MESSAGE = () =>
  "启用/禁用来自 Appsmith 的自动迁移提交。";
export const AUTOCOMMIT_ENABLE = () => "启用自动提交";
export const AUTOCOMMIT_DISABLE = () => "禁用自动提交";
export const AUTOCOMMIT_CONFIRM_DISABLE_MESSAGE = () =>
  "禁用自动提交后，在 Appsmith 实例升级后可能会产生未提交的系统更改，需要手动处理，并可能导致 Git 版本不一致。";
export const AUTOCOMMIT_IN_PROGRESS_MESSAGE = () =>
  "正在自动提交 Appsmith 升级产生的更改...";
export const AUTOCOMMIT_ENABLED_TOAST = () =>
  "已成功启用自动提交";
export const AUTOCOMMIT_DISABLED_TOAST = () =>
  "已成功禁用自动提交";
export const NEED_EMPTY_REPO_MESSAGE = () =>
  "您需要一个空仓库才能在 Appsmith 中连接 Git。请在您的 Git 服务提供商处创建一个空仓库以继续。";
export const GIT_IMPORT_WAITING = () =>
  "正在导入应用，请稍候...";
export const GIT_CONNECT_WAITING = () =>
  "正在连接 Git，请稍候...";
export const CONNECT_GIT_TEXT = () => "连接 Git";
export const ERROR_SSH_RECONNECT_MESSAGE = () =>
  "由于缺少部署密钥，我们无法连接到仓库。您可以通过以下两种方式修复：";
export const ERROR_SSH_RECONNECT_OPTION1 = () =>
  "复制下方的 SSH 密钥并将其添加到您的仓库中。";
export const ERROR_SSH_RECONNECT_OPTION2 = () =>
  "如果您想连接新仓库，也可以先断开当前连接，再进行操作。";
export const COPIED_SSH_KEY = () => "已复制 SSH 密钥";
export const NO_COPIED_SSH_KEY = () => "无法复制 SSH 密钥";
// Git Connect V2 end

// Git Branch Protection
export const UPDATE = () => "更新";
export const DEFAULT_BRANCH = () => "默认分支";
export const DEFAULT_BRANCH_DESC = (artifactNoun: string) =>
  `这是 ${artifactNoun} 的基础分支。用户从仪表盘启动 ${artifactNoun} 时，将看到从此分支部署的版本。`;
export const BRANCH_PROTECTION = () => "分支保护";
export const BRANCH_PROTECTION_DESC = () =>
  "受保护的分支可帮助您强制执行 Git 工作流。在受保护的分支中不允许对应用进行更改。";
export const GO_TO_SETTINGS = () => "前往设置";
export const NOW_PROTECT_BRANCH = () =>
  "您现在可以保护您的默认分支了。";
export const APPSMITH_ENTERPRISE = () => "Appsmith Enterprise";
export const PROTECT_BRANCH_SUCCESS = () => "已更新受保护的分支";
export const UPDATE_DEFAULT_BRANCH_SUCCESS = (branchName: string) =>
  `默认分支已更新${!!branchName ? `为 ${branchName}` : ""}`;
export const CONTACT_ADMIN_FOR_GIT = () =>
  "请联系您的工作区管理员，将您的应用连接到 Git 仓库";
export const BRANCH_PROTECTION_CALLOUT_MSG = () =>
  "当前分支已受保护；请切换到其他分支或创建新分支以编辑应用。";
export const BRANCH_PROTECTION_CALLOUT_CREATE_BRANCH = () =>
  "创建新分支";
export const BRANCH_PROTECTION_CALLOUT_UNPROTECT = () => "取消保护分支";
export const BRANCH_PROTECTION_CALLOUT_UNPROTECT_LOADING = () =>
  "正在取消分支保护...";
export const BRANCH_PROTECTION_PROTECTED = () => "已保护";
// Git Branch Protection end

// Git Connection Success
export const GIT_CONNECT_SUCCESS_TITLE = () => "已成功连接到 Git";
export const GIT_CONNECT_SUCCESS_MESSAGE = () =>
  "现在，您可以通过提交、合并和部署应用，与团队成员协作开发。";
export const GIT_CONNECT_SUCCESS_ACTION_CONTINUE = (
  artifactType: string = "applications",
) => `继续编辑 ${artifactType}`;
export const GIT_CONNECT_SUCCESS_ACTION_SETTINGS = () => "保护您的分支";
export const GIT_CONNECT_SUCCESS_PROTECTION_MSG = () =>
  "我们建议保护您的默认分支，以实现顺畅的团队协作。";
export const GIT_CONNECT_SUCCESS_GENERIC_MESSAGE = (artifactType: string) =>
  `一切就绪！您的 ${artifactType} 现已连接到 Git。`;
export const GIT_CONNECT_SUCCESS_REPO_NAME = () => "仓库名称";
export const GIT_CONNECT_SUCCESS_DEFAULT_BRANCH = () => "默认分支";
export const GIT_CONNECT_SUCCESS_DEFAULT_BRANCH_TOOLTIP = () =>
  "这是应用的基础分支。用户从仪表盘启动应用时，将看到从此分支部署的版本。";
export const GIT_CONNECT_SUCCESS_PROTECTION_DOC_CTA = () =>
  "了解有关分支保护的更多信息";
export const GIT_CONNECT_SUCCESS_GENERIC_DOC_CTA = () =>
  "了解如何使用 Git 协作开发。";
// Git Connection Success end

export const GENERAL = () => "通用";
export const BRANCH = () => "分支";

export const CONTINUOUS_DELIVERY = () => "持续交付";
export const CONFIGURE_CD_TITLE = () => "配置持续交付";
export const CONFIGURE_CD_DESC = () =>
  "若要在远程分支发生更改时自动触发拉取操作，请考虑升级至我们的企业版以获得增强功能。";
export const TRY_APPSMITH_ENTERPRISE = () => "试用 Appsmith Enterprise";

export const NAV_DESCRIPTION = () =>
  `在此项目中快速导航到任意页面、组件或文件。`;
export const ACTION_OPERATION_DESCRIPTION = () =>
  `创建新的查询、API 或 JS 对象`;
export const TABLE_WIDGET_VALIDATION_ASSIST_PROMPT = () =>
  `使用以下方式访问当前单元格：`;

export const TRIGGER_ACTION_VALIDATION_ERROR = (
  functionName: string,
  argumentName: string,
  expectedType: string,
  received: string,
) =>
  `${functionName} 期望参数 '${argumentName}' 为 ${expectedType} 类型，但收到的是 ${received}`;

// Comment card tooltips
export const MORE_OPTIONS = () => "更多选项";
export const ADD_REACTION = () => "添加表情反应";
export const RESOLVE_THREAD = () => "解决讨论";
export const RESOLVED_THREAD = () => "已解决的讨论";
export const EMOJI = () => "表情符号";

// Sniping mode messages
export const SNIPING_SELECT_WIDGET_AGAIN = () =>
  "无法识别该组件，请重新选择组件。";

export const SNIPING_NOT_SUPPORTED = () =>
  "此类组件不支持通过选择进行绑定！";

// First Time User Onboarding
// Checklist page
export enum ONBOARDING_CHECKLIST_ACTIONS {
  CONNECT_A_DATASOURCE = "连接数据源",
  CREATE_A_QUERY = "创建查询",
  ADD_WIDGETS = "添加组件",
  CONNECT_DATA_TO_WIDGET = "将数据连接到组件",
  DEPLOY_APPLICATIONS = "部署应用",
}

export const ONBOARDING_CHECKLIST_BANNER_HEADER = () =>
  "太棒了！您已掌握 Appsmith 的基本操作";
export const ONBOARDING_CHECKLIST_BANNER_BODY = () =>
  "您可以继续在此处操作，也可以前往首页查看项目是如何组织的。";
export const ONBOARDING_CHECKLIST_BANNER_BUTTON = () => "探索首页";
export const ONBOARDING_SKIPPED_FIRST_TIME_USER = () =>
  "跳过了新手引导";
export const ONBOARDING_CHECKLIST_HEADER = () => "👋 欢迎使用 Appsmith！";
export const ONBOARDING_CHECKLIST_BODY = () =>
  "让我们开始构建您的第一个应用吧！您可以自行探索 Appsmith，也可以按照下方指南了解 Appsmith 的强大功能。";
export const ONBOARDING_CHECKLIST_COMPLETE_TEXT = () => "已完成";

export const SIGNPOSTING_POPUP_SUBTITLE = () =>
  "以下是构建您的第一个应用所需完成的步骤：";
export const SIGNPOSTING_SUCCESS_POPUP = {
  title: () => "🎉 太棒了！您已掌握 Appsmith 的基本操作",
  subtitle: () =>
    "您可以继续在此构建应用。如果仍有疑问，请查阅我们的文档或尝试引导式教程。",
};

export const ONBOARDING_CHECKLIST_CONNECT_DATA_SOURCE = {
  bold: () => "连接数据源",
  normal: () => "让您的界面能够与数据通信。",
};

export const ONBOARDING_CHECKLIST_CREATE_A_QUERY = {
  bold: () => "编写您的第一个查询",
  normal: () => "用于获取要在组件中展示的数据",
};

export const ONBOARDING_CHECKLIST_ADD_WIDGETS = {
  bold: () => "在画布上放置一个组件",
  normal: () => "开始构建您的用户界面",
};

export const ONBOARDING_CHECKLIST_CONNECT_DATA_TO_WIDGET = {
  bold: () => "连接查询与组件",
  normal: () => "在绑定中使用查询名称 {{}}",
};

export const ONBOARDING_CHECKLIST_DEPLOY_APPLICATIONS = {
  bold: () => "部署您的应用",
  normal: () => "查看线上版本并分享给最终用户。",
};

export const SIGNPOSTING_LAST_STEP_TOOLTIP = () => "快完成了！";
export const SIGNPOSTING_TOOLTIP = {
  DEFAULT: {
    content: () =>
      "完成以下 5 个步骤，快速掌握构建和部署应用的基础知识。只需 5 分钟即可完成。",
  },
  CONNECT_A_DATASOURCE: {
    content: () => "让我们添加一个数据源",
  },
  CREATE_QUERY: {
    content: () => "数据源已连接。现在来编写您的第一个查询吧。",
  },
  ADD_WIDGET: {
    content: () => "查询看起来没问题，对吧？接下来我们来构建界面。",
  },
  CONNECT_DATA_TO_WIDGET: {
    content: () =>
      "很简单吧！将第 2 步编写的查询连接到此组件，以展示数据。",
  },
  DEPLOY_APPLICATION: {
    content: () =>
      "部署您的应用，即可在线预览并分享给用户。",
  },
  DOCUMENTATION: {
    content: () => "打开文档",
  },
};

export const ONBOARDING_CHECKLIST_FOOTER = () =>
  "不知道从哪里开始？试试欢迎引导教程";

export const ONBOARDING_TELEMETRY_POPUP = () =>
  "我们仅收集使用数据，以帮助 Appsmith 不断改进。您可在管理员设置中关闭此功能。";

// Introduction modal
export const HOW_APPSMITH_WORKS = () =>
  "以下是 Appsmith 工作方式的快速概览。";
export const ONBOARDING_INTRO_CONNECT_YOUR_DATABASE = () =>
  "连接您的数据库或 API";
export const DRAG_AND_DROP = () =>
  "拖放预置组件，快速搭建 UI";
export const CUSTOMIZE_WIDGET_STYLING = () =>
  "自定义每个组件的样式，然后将数据绑定到组件，并使用 JavaScript 编写任意逻辑。";
export const ONBOARDING_INTRO_PUBLISH = () =>
  "发布并设置权限共享";
export const CHOOSE_ACCESS_CONTROL_ROLES = () =>
  "立即发布并分享您的应用。可从预设的访问控制角色中选择权限。";
export const BUILD_MY_FIRST_APP = () => "我自己动手构建";
export const ONBOARDING_INTRO_FOOTER = () =>
  "让我们开始构建您的第一个应用吧";
export const START_TUTORIAL = () => "开始教程";
export const WELCOME_TO_APPSMITH = () => "欢迎使用 Appsmith！";
export const QUERY_YOUR_DATABASE = () =>
  "在 Appsmith 中直接查询您的数据库或 API。使用 JavaScript 构建动态查询。";
export const SIGNPOSTING_INFO_MENU = {
  documentation: () => "打开文档",
};

// Statusbar
export const ONBOARDING_STATUS_STEPS_FIRST = () => "首先，添加一个数据源";
export const ONBOARDING_STATUS_STEPS_FIRST_ALT = () => "接下来，添加一个数据源";
export const ONBOARDING_STATUS_STEPS_SECOND = () => "接下来，创建一个查询";
export const ONBOARDING_STATUS_STEPS_THIRD = () => "接下来，添加一个组件";
export const ONBOARDING_STATUS_STEPS_THIRD_ALT = () => "首先，添加一个组件";
export const ONBOARDING_STATUS_STEPS_FOURTH = () =>
  "接下来，将数据连接到组件";
export const ONBOARDING_STATUS_STEPS_FIVETH = () =>
  "接下来，部署您的应用";
export const ONBOARDING_STATUS_STEPS_SIXTH = () => "已完成 🎉";
export const ONBOARDING_STATUS_GET_STARTED = () => "开始使用";

// Tasks
// 1. datasource
export const ONBOARDING_TASK_DATASOURCE_HEADER = () =>
  "从添加您的第一个数据源开始";
export const ONBOARDING_TASK_DATASOURCE_BODY = () =>
  "添加数据源能让应用开发更强大。如果您手头没有数据也不用担心，我们提供了示例数据集供您使用。";
export const ONBOARDING_TASK_DATASOURCE_BUTTON = () => "添加数据源";
export const ONBOARDING_TASK_DATASOURCE_FOOTER_ACTION = () => "添加组件";
export const ONBOARDING_TASK_DATASOURCE_FOOTER = () => "先。";
// 2. query
export const ONBOARDING_TASK_QUERY_HEADER = () => "接下来，创建一个查询";
export const ONBOARDING_TASK_QUERY_BODY = () =>
  "太棒了，您已成功添加数据源！下一步是基于该数据创建一个查询。";
export const ONBOARDING_TASK_QUERY_BUTTON = () => "创建查询";
export const ONBOARDING_TASK_QUERY_FOOTER_ACTION = () => "添加组件";
// 2. widget
export const ONBOARDING_TASK_WIDGET_HEADER = () =>
  "接下来，添加一个组件以开始展示数据";
export const ONBOARDING_TASK_WIDGET_BODY = () =>
  "太棒了，您已成功添加数据源！下一步是添加组件，开始可视化您的数据。";
export const ONBOARDING_TASK_WIDGET_BUTTON = () => "添加组件";
export const ONBOARDING_TASK_WIDGET_FOOTER_ACTION = () =>
  "部署您的应用";
export const ONBOARDING_TASK_FOOTER = () => "或者，您也可以";

export const USE_SNIPPET = () => "代码片段";
export const SNIPPET_TOOLTIP = () => "搜索代码片段";

// Welcome page
export const WELCOME_HEADER = () => "快完成了";
export const WELCOME_BODY = () => "请先设置您的账户";
export const WELCOME_ACTION = () => "开始使用";
export const PRODUCT_UPDATES_CONFIRMATION_LABEL = () =>
  "我同意接收安全与产品更新通知";

// API Editor
export const API_EDITOR_TAB_TITLES = {
  HEADERS: () => "请求头",
  PARAMS: () => "参数",
  BODY: () => "请求体",
  PAGINATION: () => "分页",
  AUTHENTICATION: () => "认证",
  SETTINGS: () => "设置",
};
export const ACTION_EXECUTION_MESSAGE = (actionType: string) =>
  `正在发送 ${actionType} 请求`;
export const ACTION_EXECUTION_CANCEL = () => "取消请求";

export const WELCOME_FORM_HEADER = () => "让我们更好地了解您！";
export const WELCOME_FORM_FIRST_NAME = () => "名字";
export const WELCOME_FORM_LAST_NAME = () => "姓氏";
export const WELCOME_FORM_EMAIL_ID = () => "邮箱";
export const WELCOME_FORM_CREATE_PASSWORD = () => "输入密码";
export const WELCOME_FORM_VERIFY_PASSWORD = () => "确认密码";
export const WELCOME_FORM_DATA_COLLECTION_HEADER = () =>
  "使用数据偏好设置";
export const WELCOME_FORM_DATA_COLLECTION_BODY = () =>
  "分享匿名使用数据，帮助我们改进产品。";
export const WELCOME_FORM_DATA_COLLECTION_LINK = () => "查看具体共享内容";
export const WELCOME_FORM_DATA_COLLECTION_LABEL_ENABLE = () =>
  "分享数据，让 Appsmith 变得更好！";
export const WELCOME_FORM_DATA_COLLECTION_LABEL_DISABLE = () =>
  "不分享任何数据";
export const WELCOME_FORM_NEWLETTER_HEADER = () => "保持联系";
export const WELCOME_FORM_NEWLETTER_LABEL = () =>
  "获取我们的最新动态。我们绝不会发送垃圾邮件。";
export const WELCOME_FORM_SUBMIT_LABEL = () => "创建您的第一个应用";

// Help tooltips
export const ACCOUNT_TOOLTIP = () => "您的账户";
export const RENAME_APPLICATION_TOOLTIP = () => "重命名应用";
export const LOGO_TOOLTIP = () => "返回首页";
export const ADD_PAGE_TOOLTIP = () => "添加新页面";
export const ADD_DATASOURCE_TOOLTIP = () =>
  "添加数据源或创建新查询";
export const ADD_WIDGET_TOOLTIP = () => "查找并添加组件";
export const HELP_RESOURCE_TOOLTIP = () => "帮助与资源";
export const COPY_ELEMENT = () => "复制元素";
export const SHOW_TEMPLATES = () => "添加查询";
export const LAYOUT_DROPDOWN_TOOLTIP = () =>
  "选择您的应用在桌面端、平板和移动端的显示方式";
export const DEPLOY_BUTTON_TOOLTIP = () =>
  "部署当前版本的应用";
export const SHARE_BUTTON_TOOLTIP = () => "邀请团队成员加入 Appsmith";
export const SHARE_BUTTON_TOOLTIP_WITH_USER = (length: number) => () =>
  `已与 ${length} 位其他用户共享`;
export const DEBUGGER_TOOLTIP = () => "打开调试器";
export const PAGE_PROPERTIES_TOOLTIP = () => "页面属性";
export const CLEAR_LOG_TOOLTIP = () => "清空日志";
export const ADD_JS_ACTION = () => "添加新的 JS 对象";
export const ENTITY_MORE_ACTIONS_TOOLTIP = () => "更多操作";
export const NOTIFICATIONS_TOOLTIP = () => "通知";

// Navigation Menu
export const DEPLOY_MENU_OPTION = () => "部署";
export const CURRENT_DEPLOY_PREVIEW_OPTION = () => "当前已部署版本";
export const CONNECT_TO_GIT_OPTION = () => "连接到 Git 仓库";

//
export const GO_TO_PAGE = () => "跳转到页面";
export const DEFAULT_PAGE_TOOLTIP = () => "默认页面";
export const HIDDEN_TOOLTIP = () => "隐藏";
export const CLONE_TOOLTIP = () => "克隆";
export const DELETE_TOOLTIP = () => "删除";
export const SETTINGS_TOOLTIP = () => "设置";

// settings
export const ADMIN_SETTINGS = () => "管理员设置";
export const HELP = () => "帮助";
export const RESTART_BANNER_BODY = () =>
  "请稍等，操作即将完成。";
export const RESTART_BANNER_HEADER = () => "正在重启您的服务器";
export const RESTART_ERROR_BODY = () =>
  "您可以尝试再次重启服务器，以使设置生效。";
export const RESTART_ERROR_HEADER = () => "重启失败";
export const RETRY_BUTTON = () => "重试";
export const INFO_VERSION_MISMATCH_FOUND_RELOAD_REQUEST = () =>
  "嘿！有新版本的 Appsmith 可用，请考虑刷新页面。";
export const TEST_EMAIL_SUCCESS = (email: string) => () =>
  `测试邮件已发送，请检查 ${email} 的收件箱。`;
export const TEST_EMAIL_SUCCESS_TROUBLESHOOT = () => "排查问题";
export const TEST_EMAIL_FAILURE = () => "发送测试邮件失败";

export const ADMIN_SETTINGS_EMAIL_WARNING = () =>
  "请确保 SMTP 服务器配置正确。该配置将用于发送密码重置和邮箱验证邮件。";
export const DISCONNECT_AUTH_ERROR = () =>
  "无法断开唯一已连接的身份验证方式。";
export const MANDATORY_FIELDS_ERROR = () => "必填字段不能为空";
export const FORM_LOGIN_DESC = () =>
  "允许组织成员通过 Appsmith 表单登录。";
export const GOOGLE_AUTH_DESC = () =>
  "允许组织成员通过 Google（OAuth 2.0）单点登录（SSO）登录。";
export const GITHUB_AUTH_DESC = () =>
  "允许组织成员通过 GitHub（OAuth 2.0）单点登录（SSO）登录。";
export const SAML_AUTH_DESC = () =>
  "允许组织成员通过您选择的 SAML2 兼容提供商登录。";
export const OIDC_AUTH_DESC = () =>
  "允许组织成员通过您选择的 OIDC 兼容提供商登录。";
export const SAVE_BUTTON = () => "保存更改";
export const SAVE_AND_RESTART_BUTTON = () => "保存并重启";
export const SAVE_AND_REFRESH_BUTTON = () => "保存并刷新";
export const RESET_BUTTON = () => "重置";
export const BUSINESS_TAG = () => "商业版";
export const ENTERPRISE_TAG = () => "企业版";

// Upgrade pages begin
export const AVAILABLE_ON_BUSINESS = () => "仅限商业版可用";
export const EXCLUSIVE_TO_BUSINESS = (
  featureName: string,
  planName: "business" | "enterprise" = "business",
) =>
  `${featureName} 功能仅限使用 ${planName} 计划的工作区使用。`;
export const AVAILABLE_ON_ENTERPRISE = () => "仅限 Appsmith 企业版可用";
// Upgrade pages end

// Audit logs begin
export const AUDIT_LOGS = () => "审计日志";
export const TRY_AGAIN_WITH_YOUR_FILTER = () => "请使用您的筛选条件重试";

// Audit logs Upgrade page begin
export const INTRODUCING = (featureName: string) =>
  `推出 ${featureName}`;
export const AUDIT_LOGS_UPGRADE_PAGE_SUB_HEADING = () =>
  "查看工作区中带时间戳的事件记录。可按事件类型、用户、资源 ID 和时间进行筛选，并深入查看每个事件以进一步调查。";
export const SECURITY_AND_COMPLIANCE = () => "安全与合规";
export const SECURITY_AND_COMPLIANCE_DETAIL1 = () =>
  "主动降低权限配置错误带来的风险，在发生关键安全事件后回滚变更，并持续对照您的合规策略进行检查。";
export const SECURITY_AND_COMPLIANCE_DETAIL2 = () =>
  "即将支持导出至主流合规工具";
export const DEBUGGING = () => "调试";
export const DEBUGGING_DETAIL1 = () =>
  "通过按用户和资源 ID 筛选的事件时间线进行调试，将其与最终用户和开发者操作关联，并回溯到应用的上一个已知良好状态。";
export const INCIDENT_MANAGEMENT = () => "事件管理";
export const INCIDENT_MANAGEMENT_DETAIL1 = () =>
  "从事件发生时刻回溯，查看谁执行了哪些操作，将事件与破坏性变更关联，并开展根本原因分析（RCA），以预防未来类似事件。";
// Audit logs Upgrade page end
// Audit logs end

// Access control upgrade page begin
export const GRANULAR_ACCESS_CONTROL_FOR_TEAMS = () =>
  "面向团队的精细化访问控制";
export const ACCESS_CONTROL_UPGRADE_PAGE_SUB_HEADING = () =>
  "全面控制工作区内所有应用资源的权限。通过属性进行细粒度权限管理。结合权限与用户组，轻松定义访问级别。";
export const SECURITY_APPS_LEAST_PRIVILEGE = () =>
  "基于最小必要权限保障应用安全";
export const SECURITY_APPS_LEAST_PRIVILEGE_DETAIL1 = () =>
  `创建基于最小必要权限的默认角色，<span>例如：仅查看</span>，并将这些角色分配给用户组，<span>例如：市场部</span>，再针对特殊需求进行调整，<span>例如：内容创作者_执行查询</span>。`;
export const PREVENT_ACCIDENTAL_DAMAGE = () =>
  "防止意外损坏数据";
export const PREVENT_ACCIDENTAL_DAMAGE_DETAIL1 = () =>
  `为整个用户组分配编辑和删除权限，再进行精细化调整，确保非专业用户不会在您喊出“恢复”之前误删数据表或批量删除流式数据记录。`;
export const RESTRICT_PUBLIC_EXPOSURE = () =>
  "限制敏感数据的公开暴露";
export const RESTRICT_PUBLIC_EXPOSURE_DETAIL1 = () =>
  "主动禁止非管理员或非超级管理员用户组将您的应用公开分享，或将应用数据导出到您的环境、域名和安全边界之外。";
export const ACCESS_CONTROL_UPGRADE_PAGE_FOOTER = () =>
  "升级至我们的商业版，即可解锁精细化访问控制、审计日志和单点登录（SSO），全面提升安全性与可靠性。";
// Access control upgrade page end

// Provisioning upgrade page begin
export const USER_PROVISIONING_FOR_ENTERPRISES = () =>
  "通过您的身份提供商集中管理 Appsmith 用户";
export const PROVISIONING_UPGRADE_PAGE_SUB_HEADING = () =>
  `集中添加和移除 Appsmith 用户，并将现有用户组同步至 Appsmith。`;
export const PROVISION_DEPROVISION_USERS = () =>
  "通过身份提供商（IdP）配置/取消配置用户";
export const PROVISION_DEPROVISION_USERS_DETAIL1 = () =>
  `通过 IdP 使用 SCIM 协议，集中控制用户对 Appsmith 工作区和应用的授权与访问。<div>&nbsp;</div><div><span style="font-style: italic;font-weight: normal;">更多协议即将支持</span></div>`;
export const AUTO_GROUP_SYNC = () => "自动同步用户组";
export const AUTO_GROUP_SYNC_DETAIL1 = () =>
  `从 IdP 同步用户组到 Appsmith 后，可轻松管理各组的访问权限。`;
export const PROVISIONING_UPGRADE_PAGE_FOOTER = () =>
  "在 Appsmith 企业版中，通过精细化访问控制、审计日志、自定义 SSO 等功能，全面保障您的应用安全。";
// Provisioning upgrade page end

//
export const WELCOME_FORM_NON_SUPER_USER_ROLE_DROPDOWN = () =>
  "请告诉我们您的主要技能方向";
export const WELCOME_FORM_NON_SUPER_USER_ROLE = () => "角色";
export const WELCOME_FORM_NON_SUPER_USER_USE_CASE = () =>
  "您希望用 Appsmith 做什么？";
export const WELCOME_FORM_NON_SUPER_USER_PROFICIENCY_LEVEL = () =>
  "您的整体开发熟练程度如何？";
export const WELCOME_FORM_FULL_NAME = () => "您的全名是？";

export const WELCOME_FORM_PROFICIENCY_ERROR_MESSAGE = () =>
  "请选择熟练程度";
export const WELCOME_FORM_USE_CASE_ERROR_MESSAGE = () =>
  "请选择使用场景";
export const WELCOME_FORM_FULL_NAME_ERROR_MESSAGE = () =>
  "请输入您的全名";

export const WELCOME_FORM_EMAIL_ERROR_MESSAGE = () =>
  "请输入有效的邮箱地址。";

export const WELCOME_FORM_STRONG_PASSWORD_ERROR_MESSAGE = () =>
  "请输入强度足够的密码。";

export const WELCOME_FORM_GENERIC_ERROR_MESSAGE = () =>
  "此字段为必填项。";

export const WELCOME_FORM_PASSWORDS_NOT_MATCHING_ERROR_MESSAGE = () =>
  "两次输入的密码不一致。";

export const QUERY_CONFIRMATION_MODAL_MESSAGE = () =>
  `确定要运行 `;
export const ENTITY_EXPLORER_TITLE = () => "导航";
export const MULTI_SELECT_PROPERTY_PANE_MESSAGE = () =>
  `请选择一个组件以查看其属性`;
export const WIDGET_MULTI_SELECT = () => "已选择多个";
export const WIDGET_DEPRECATION_MESSAGE = (widgetName: string) =>
  `拖入最新的 ${widgetName} 组件，即可解锁新功能，并避免该组件停用带来的问题。`;

export const LOCK_ENTITY_EXPLORER_MESSAGE = () => `锁定侧边栏打开`;
export const CLOSE_ENTITY_EXPLORER_MESSAGE = () => `关闭侧边栏`;
export const JS_TOGGLE_DISABLED_MESSAGE = "Clear the field to toggle back";
export const JS_TOGGLE_SWITCH_JS_MESSAGE =
  "切换到 JS 模式，使用 JavaScript 自定义您的数据";
export const PROPERTY_PANE_EMPTY_SEARCH_RESULT_MESSAGE =
  "根据您的搜索未找到任何属性";
export const PROPERTY_SEARCH_INPUT_PLACEHOLDER =
  "搜索控件、标签等";

export const PROPERTY_PANE_TITLE_RENAME_DISABLED = () =>
  "此组件无法重命名";
export const EXPLORER_BETA_ENTITY = () => "测试版";
export const BINDING_WIDGET_WALKTHROUGH_TITLE = () => "组件属性";
export const BINDING_WIDGET_WALKTHROUGH_DESC = () =>
  `我们已为您设置了表格的数据属性。您可以随时修改它。属性面板是配置组件的中心枢纽，可轻松调整各项设置。`;

// API 面板
export const API_PANE_NO_BODY = () => "此请求没有请求体";
export const API_PANE_AUTO_GENERATED_HEADER = () =>
  "此 Content-Type 头由 Appsmith 根据 API 请求体类型自动生成。如需覆盖该值，请手动添加新的 Content-Type 头。";
export const API_PANE_DUPLICATE_HEADER = (headerName: string) =>
  `这是一个重复的请求头，将被您添加的 ${headerName} 请求头覆盖。`;

export const TABLE_WIDGET_TOTAL_RECORD_TOOLTIP = () =>
  "存储表格中的总行数，用于计算分页页数，从而启用或禁用上一页/下一页控件。";
export const CREATE_DATASOURCE_TOOLTIP = () => "添加新数据源";
export const ADD_QUERY_JS_TOOLTIP = () => "添加新查询/JS 对象";
export const LIST_WIDGET_V2_TOTAL_RECORD_TOOLTIP = () =>
  "列表源数据中的记录总数。该值用于计算应显示的页数。";

// 添加数据源
export const GENERATE_APPLICATION_TITLE = () => "生成页面";
export const GENERATE_APPLICATION_DESCRIPTION = () =>
  "快速生成一个页面，对数据库表执行增删改查（CRUD）操作";
export const DELETE_WORKSPACE_SUCCESSFUL = () =>
  "工作区已成功删除";

// 主题（Theming）
export const CHANGE_APP_THEME = (name: string) => `已应用主题 ${name}`;
export const SET_DEFAULT_SELECTED_THEME = (name: string) =>
  `未找到自定义主题，已应用默认主题 ${name}`;
export const SAVE_APP_THEME = (name: string) => `主题 ${name} 已保存`;
export const DELETE_APP_THEME = (name: string) => `主题 ${name} 已删除`;
export const DELETE_APP_THEME_WARNING = () =>
  `确定要删除此主题吗？此操作无法撤销。`;
export const APP_THEME_BETA_CARD_HEADING = () => `🎨 为您的应用设置主题`;
export const APP_THEME_BETA_CARD_CONTENT = () =>
  `通过全局样式自定义应用外观。完整组件支持即将推出。`;

export const UPGRADE_TO_EE = (authLabel: string) =>
  `您好，我想升级并开始使用 ${authLabel} 身份验证。`;
export const UPGRADE_TO_EE_FEATURE = (feature: string) =>
  `您好，我想升级并开始使用 ${feature} 功能。`;
export const UPGRADE_TO_EE_GENERIC = () => `您好，我想升级`;
export const ADMIN_AUTH_SETTINGS_TITLE = () => "身份验证";
export const ADMIN_AUTH_SETTINGS_SUBTITLE = () =>
  "选择您希望用于用户身份验证的协议";
export const DANGER_ZONE = () => "危险区域";
export const DISCONNECT_AUTH_METHOD = () => "断开连接";
export const DISCONNECT_CONFIRMATION = () => "确定吗？";

// 品牌定制（Branding）
export const ADMIN_BRANDING_SETTINGS_TITLE_UPGRADE = () =>
  "为您的工作区启用自定义品牌";
export const ADMIN_BRANDING_SETTINGS_SUBTITLE_UPGRADE = () =>
  "只需几步点击，即可让您的工作区和应用更具个性（如下方示例）。上传 Logo 和网站图标，设置主色调，并预览新外观。如需保存喜欢的样式，请升级至商业版。";
export const ADMIN_BRANDING_COLOR_TOOLTIP = () =>
  `选择主色调后，系统将自动智能填充辅助色和强调色。您也可以手动调整以获得理想效果。`;
export const ADMIN_BRANDING_LOGO_SIZE_ERROR = () =>
  `上传文件大小必须小于 2MB`;
export const ADMIN_BRANDING_LOGO_DIMENSION_ERROR = () =>
  `Logo 高度至少应为 256 像素`;
export const ADMIN_BRANDING_LOGO_FORMAT_ERROR = () =>
  `上传文件必须为 .SVG、.PNG 或 .JPG 格式`;
export const ADMIN_BRANDING_LOGO_REQUIREMENT = () =>
  `仅支持 .SVG、.PNG 或 .JPG • 最大 2MB`;
export const ADMIN_BRANDING_FAVICON_DIMENSION_ERROR = () =>
  `上传文件尺寸不得超过 48×48 像素`;
export const ADMIN_BRANDING_FAVICON_SIZE_ERROR = () =>
  `上传文件大小必须小于 2MB`;
export const ADMIN_BRANDING_FAVICON_FORMAT_ERROR = () =>
  `上传文件必须为 .ICO、.PNG 或 .JPG 格式`;
export const ADMIN_BRANDING_FAVICON_REQUIREMENT = () =>
  `仅支持 .ICO、.PNG 或 .JPG • 最大 48×48`;
export const PROFILE_DISPLAY_PICTURE_REQUIREMENT = () =>
  `仅支持 .ICO、.PNG 或 .JPG • 最大 32×32`;

export const ADMIN_BRANDING_COLOR_TOOLTIP_PRIMARY = () =>
  `用于按钮、链接及其他交互元素。`;
export const ADMIN_BRANDING_COLOR_TOOLTIP_BACKGROUND = () =>
  `用作身份验证页面的背景色。`;
export const ADMIN_BRANDING_COLOR_TOOLTIP_HOVER = () =>
  `用作按钮的悬停颜色。`;
export const ADMIN_BRANDING_COLOR_TOOLTIP_FONT = () =>
  `用作按钮的文字颜色。`;
export const ADMIN_BRANDING_COLOR_TOOLTIP_DISABLED = () =>
  `用作禁用按钮的背景色。`;
export const ADMIN_BRANDING_UPGRADE_INTERCOM_MESSAGE = () =>
  `我希望为我的工作区启用自定义品牌，并对 Appsmith 商业版感兴趣。`;

// 引导式教程（Guided Tour）

// -- 步骤 ---
export const STEP_ONE_TITLE = () =>
  "第一步是查询数据库。此处我们正在查询一个包含客户数据的 Postgres 数据库。";
export const STEP_ONE_SUCCESS_TEXT = () =>
  "太棒了！您已成功查询数据库，下方可见查询结果。";
export const STEP_ONE_BUTTON_TEXT = () => "进入下一步";
export const STEP_TWO_TITLE = () =>
  "让我们将此结果显示在表格中。请选择我们为您添加的表格组件。";
export const STEP_THREE_TITLE = () =>
  "将查询结果展示在表格中。";
export const STEP_THREE_SUCCESS_TEXT = () =>
  "干得漂亮！表格现已显示查询结果。您可以在任意输入框中使用 {{ }} 绑定数据到组件。";
export const STEP_THREE_SUCCESS_BUTTON_TEXT = () => "进入下一步";
export const STEP_FOUR_TITLE = () =>
  "接下来，构建一个表单以更新客户记录";
export const STEP_FOUR_HINT_BUTTON_TEXT = () => "继续";
export const STEP_FOUR_SUCCESS_TEXT = () =>
  "太好了！您已将输入框与表格选中行关联。输入框将始终显示所选行的数据。";
export const STEP_FOUR_SUCCESS_BUTTON_TEXT = () => "进入下一步";
export const STEP_FIVE_TITLE = () =>
  "将“客户信息更新表单”中的所有输入字段与表格关联";
export const STEP_FIVE_HINT_TEXT = () =>
  `现在，将容器中其余组件与表格的选中行进行绑定。`;
export const STEP_FIVE_SUCCESS_TEXT = () =>
  "做得很好！所有输入框现已与表格选中行关联。";
export const STEP_FIVE_SUCCESS_BUTTON_TEXT = () => "进入下一步";
export const STEP_SIX_TITLE = () =>
  "添加一个“更新”按钮以触发更新查询";
export const STEP_SIX_SUCCESS_TEXT = () =>
  "完美！您的更新按钮已准备好触发更新查询。";
export const STEP_SIX_SUCCESS_BUTTON_TEXT = () => "进入下一步";
export const STEP_SEVEN_TITLE = () =>
  "通过绑定按钮组件来触发 updateCustomerInfo 查询";
export const STEP_EIGHT_TITLE = () =>
  "成功触发更新查询后，重新获取更新后的客户数据。";
export const STEP_EIGHT_SUCCESS_TEXT = () =>
  "出色！您现已构建出一个可查看并更新客户数据的工具。";
export const STEP_NINE_TITLE = () => "最后一步：测试并部署您的应用";
export const CONTINUE = () => "继续";
export const PROCEED_TO_NEXT_STEP = () => "进入下一步";
export const PROCEED = () => "继续";
export const COMPLETE = () => "完成";

// -- 结束教程 --
export const END_TUTORIAL = () => "结束教程";
export const CANCEL_DIALOG = () => "取消";

// -- 教程介绍 --
export const TITLE = () =>
  "在本教程中，我们将构建一个用于展示客户信息的工具";
export const DESCRIPTION = () =>
  "该工具包含一个显示客户数据的表格，以及一个用于更新特定客户记录的表单。开始构建前，可先试用下方的示例工具。";
export const BUTTON_TEXT = () => "开始构建";

// -- 评分 --
export const RATING_TITLE = () =>
  "恭喜！您刚刚在 Appsmith 中完成了您的第一个应用。";
export const RATING_DESCRIPTION = () =>
  "现在您可以邀请他人使用此应用。";
export const RATING_TEXT = () => "请评价您的体验";

// -- 结束语 --
export const END_TITLE = () => "下一步？开始构建您自己的应用吧。";
export const END_DESCRIPTION = () =>
  "检查查询、组件等的属性。";
export const END_BUTTON_TEXT = () => "开始构建应用";

// 上下文菜单
export const CONTEXT_RENAME = () => "重命名";
export const CONTEXT_SHOW_BINDING = () => "显示绑定";
export const CONTEXT_MOVE = () => "移动到页面";
export const CONTEXT_COPY = () => "复制到页面";
export const CONTEXT_DUPLICATE = () => "复制";
export const CONTEXT_DELETE = () => "删除";
export const CONFIRM_CONTEXT_DELETE = () => "确定吗？";
export const CONFIRM_CONTEXT_DELETING = () => "正在删除";
export const CONTEXT_NO_PAGE = () => "无页面";
export const CONTEXT_REFRESH = () => "刷新";
export const CONTEXT_CLONE = () => "克隆";
export const CONTEXT_SETTINGS = () => "设置";
export const CONTEXT_PARTIAL_EXPORT = () => "导出";
export const CONTEXT_PARTIAL_IMPORT = () => "导入";
export const CONTEXT_SET_AS_HOME_PAGE = () => "设为首页";
export const CONTEXT_INSPECT_STATE = () => "检查状态";
export const PAGE = () => "页面";
export const PAGES = () => "页面";

// 实体资源管理器（Entity Explorer）
export const ADD_DATASOURCE_BUTTON = () => "添加数据源";
export const ADD_WIDGET_BUTTON = () => "添加组件";
export const ADD_QUERY_JS_BUTTON = () => "添加查询/JS";
export const EMPTY_WIDGET_MAIN_TEXT = () => "暂无组件";
export const EMPTY_WIDGET_BUTTON_TEXT = () => "新建组件";
export const EMPTY_QUERY_JS_MAIN_TEXT = () => "暂无查询/JS";
export const EMPTY_QUERY_JS_BUTTON_TEXT = () => "新建查询/JS";
export const EMPTY_DATASOURCE_MAIN_TEXT = () => "暂无数据源";
export const EMPTY_DATASOURCE_BUTTON_TEXT = () => "新建数据源";
export const SEARCH_DATASOURCES = () => "搜索数据源";

// Templates
export const MORE = () => "更多";
export const SHOW_LESS = () => "收起";
export const CHOOSE_WHERE_TO_FORK = () => "选择模板派生位置";
export const SELECT_WORKSPACE = () => "选择工作区";
export const FORK_TEMPLATE = () => "派生模板";
export const TEMPLATES = () => "模板";
export const FORK_THIS_TEMPLATE = () => "使用模板";
export const FORK_THIS_TEMPLATE_BUILDING_BLOCK = () => "使用构建模块";
export const COULDNT_FIND_TEMPLATE = () =>
  "找不到您想要的内容？";
export const COULDNT_FIND_TEMPLATE_DESCRIPTION = () =>
  "提交您希望看到的模板建议，或为他人提出的请求点赞，我们的团队将优先处理。";
export const REQUEST_TEMPLATE = () => "请求新模板";
export const REQUEST_BUILDING_BLOCK = () => "请求新构建模块";
export const SEARCH_TEMPLATES = () => "搜索模板";
export const INTRODUCING_TEMPLATES = () => "模板上线啦！";
export const TEMPLATE_NOTIFICATION_DESCRIPTION = () =>
  "使用这些模板快速学习、创建并构建应用";
export const GO_BACK = () => "返回";
export const OVERVIEW = () => "概览";
export const FUNCTION = () => "功能";
export const INDUSTRY = () => "使用场景";
export const DATASOURCES = () => "数据源";
export const NOTE = () => "注意：";
export const NOTE_MESSAGE = () => "您也可以添加自己的数据源";
export const WIDGET_USED = () => "组件";
export const SIMILAR_TEMPLATES = () => "相似模板";
export const VIEW_ALL_TEMPLATES = () => "查看所有模板";
export const FILTERS = () => "筛选条件";
export const FILTER_SELECTALL = () => "全选";
export const FILTER_SELECT_PAGE = () => "添加所选页面";
export const FILTER_SELECT_PAGES = () => "添加所选页面";
export const FORKING_TEMPLATE = () => "正在设置模板";
export const FETCHING_TEMPLATES = () => "正在加载模板详情";
export const FETCHING_TEMPLATE_LIST = () => "正在加载模板列表";

export const TEMPLATES_BACK_BUTTON = () => "返回";
export const SKIP_START_WITH_USE_CASE_TEMPLATES = () =>
  "跳过此步骤，稍后再操作";

export const IMAGE_LOAD_ERROR = () => "无法显示图片";

export const REDIRECT_URL_TOOLTIP = () =>
  "配置身份提供商（IdP）的回调/重定向 URL 时将使用此地址";
export const ENTITY_ID_TOOLTIP = () =>
  "配置身份提供商（IdP）的 Entity ID 时将使用此地址";

export const FORK_APP_MODAL_LOADING_TITLE = () =>
  "正在获取可派生的工作区...";
export const FORK_APP_MODAL_EMPTY_TITLE = () =>
  "暂无可派生的工作区";
export const FORK_APP_MODAL_SUCCESS_TITLE = () =>
  "选择应用派生位置";
export const FORK = () => `派生`;

export const CLEAN_URL_UPDATE = {
  name: () => "更新 URL",
  shortDesc: () =>
    "您应用中的所有 URL 将更新为包含应用名和页面名的新可读格式。",
  description: [
    () =>
      "您应用中的所有 URL 将更新为新样式，使您的应用更易查找，URL 更易记忆。",
    (url: string) =>
      `当前应用的 URL 将变为：<br /><code style="line-break: anywhere; padding: 2px 4px; line-height: 22px">${url}</code>`,
  ],
  disclaimer: () =>
    "对 <strong>appsmith.URL.fullpath</strong> 和 <strong>appsmith.URL.pathname</strong> 属性的现有引用行为将发生变化。",
};

export const MEMBERS_TAB_TITLE = (
  length: number,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isFreeInstance?: boolean,
) => `用户 (${length})`;
export const SEARCH_USERS = (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isFreeInstance?: boolean,
) => `搜索用户`;

export const CREATE_PAGE = () => "新建空白页面";
export const CANVAS_NEW_PAGE_CARD = () => "创建新页面";
export const ADD_PAGE_FROM_TEMPLATE = () => "从模板添加页面";
export const INVALID_URL = () =>
  "请输入有效的 URL，例如 https://example.com";
export const SAVE_OR_DISCARD_DATASOURCE_WARNING = () =>
  `退出此页面将丢失未保存的更改，请先保存。`;

export const APP_SETTINGS_PANE_HEADER = () => "设置";
export const APP_SETTINGS_CLOSE_TOOLTIP = () => "关闭设置面板";

export const GENERAL_SETTINGS_SECTION_HEADER = () => "通用";
export const GENERAL_SETTINGS_SECTION_CONTENT_HEADER = () => "通用设置";
export const GENERAL_SETTINGS_SECTION_HEADER_DESC = () => "应用名称与图标";
export const GENERAL_SETTINGS_APP_NAME_LABEL = () => "应用名称";
export const GENERAL_SETTINGS_NAME_EMPTY_MESSAGE = () =>
  "应用名称不能为空";
export const GENERAL_SETTINGS_NAME_SPECIAL_CHARACTER_ERROR = () =>
  "仅允许字母、数字或 '-()' 字符";
export const GENERAL_SETTINGS_APP_ICON_LABEL = () => "应用图标";
export const GENERAL_SETTINGS_APP_URL_LABEL = () => "应用路径（Slug）";
export const GENERAL_SETTINGS_APP_URL_PLACEHOLDER = () => "app-url";
export const GENERAL_SETTINGS_APP_URL_PLACEHOLDER_FETCHING = () =>
  "正在生成应用路径";
export const GENERAL_SETTINGS_APP_URL_INVALID_MESSAGE = () =>
  "路径只能包含小写字母、数字和连字符（-）";
export const GENERAL_SETTINGS_APP_URL_WARNING_MESSAGE = () =>
  "修改此应用路径将同时影响编辑版和已部署版的应用。";
export const GENERAL_SETTINGS_APP_URL_CHECKING_MESSAGE = () =>
  "检查可用性中...";
export const GENERAL_SETTINGS_APP_URL_AVAILABLE_MESSAGE = () => "可用";
export const GENERAL_SETTINGS_APP_URL_UNAVAILABLE_MESSAGE = () =>
  "该路径已被其他应用占用。";
export const GENERAL_SETTINGS_APP_URL_EMPTY_VALUE_MESSAGE = () =>
  "请输入内容";
export const ERROR_IN_DISABLING_STATIC_URL = () =>
  "禁用静态 URL 时出错，请重试。";
export const STATIC_URL_DISABLED_SUCCESS = () =>
  "静态 URL 已禁用。应用已恢复为默认 Appsmith URL。";
export const STATIC_URL_CHANGE_SUCCESS = () =>
  "应用路径已更新。所有页面现使用新的基础 URL。";
export const ERROR_IN_FETCHING_APP_SLUG_SUGGESTION = () =>
  "获取应用路径建议时出错，请重试。";
export const ERROR_IN_ENABLING_STATIC_URL = () =>
  "启用静态 URL 时出错，请重试。";
export const STATIC_URL_DOCS_LINK_TEXT = () => "在文档中了解更多";

export const PAGE_SETTINGS_PAGE_SLUG_CHECKING_MESSAGE = () =>
  "检查可用性中...";
export const PAGE_SETTINGS_PAGE_SLUG_AVAILABLE_MESSAGE = () => "可用";
export const PAGE_SETTINGS_PAGE_SLUG_UNAVAILABLE_MESSAGE = () =>
  "该路径已被其他页面占用。";
export const PAGE_SETTINGS_PAGE_SLUG_DEPLOY_MESSAGE = () =>
  "部署应用以应用此路径";
export const PAGE_SETTINGS_PAGE_NAME_CONFLICTING_SLUG_MESSAGE = () =>
  "此页面名称与现有页面路径冲突。";

export const THEME_SETTINGS_SECTION_HEADER = () => "主题";
export const THEME_SETTINGS_SECTION_CONTENT_HEADER = () => "主题设置";
export const THEME_SETTINGS_SECTION_HEADER_DESC = () =>
  "设置主题、颜色和字体";

export const PAGE_SETTINGS_SECTION_HEADER = () => "页面设置";
export const PAGE_SETTINGS_SECTION_CONTENT_HEADER = () => "设置";
export const PAGE_SETTINGS_PAGE_NAME_LABEL = () => "页面名称";
export const PAGE_SETTINGS_NAME_EMPTY_MESSAGE = () =>
  "页面名称不能为空";
export const PAGE_SETTINGS_NAME_SPECIAL_CHARACTER_ERROR = () =>
  "仅允许字母、数字或 '-' 字符";
export const PAGE_SETTINGS_PAGE_URL_LABEL = () => "修改页面 URL";
export const PAGE_SETTINGS_PAGE_URL_VERSION_UPDATE_1 = () => "请";
export const PAGE_SETTINGS_PAGE_URL_VERSION_UPDATE_2 = () => "更新";
export const PAGE_SETTINGS_PAGE_URL_VERSION_UPDATE_3 = () =>
  "您的应用 URL 至新格式后，方可设置页面 URL。";
export const PAGE_SETTINGS_SHOW_PAGE_NAV = () => "显示页面导航";
export const PAGE_SETTINGS_SHOW_PAGE_NAV_TOOLTIP = () =>
  "在预览模式下控制是否在 Appsmith 导航栏中显示此页面";
export const PAGE_SETTINGS_SET_AS_HOMEPAGE = () => "设为首页";
export const PAGE_SETTINGS_SET_AS_HOMEPAGE_TOOLTIP = () =>
  "这是当前首页，您可通过将其他页面设为首页来更改。";
export const PAGE_SETTINGS_SET_AS_HOMEPAGE_TOOLTIP_NON_HOME_PAGE = () =>
  "将此页面设为首页，将覆盖之前设置的首页。";
export const PAGE_SETTINGS_ACTION_NAME_CONFLICT_ERROR = (name: string) =>
  `${name} 已被使用。`;

export const CODE_EDITOR_LOADING_ERROR = (message?: string) =>
  `代码编辑器加载失败${message ? `：${message}` : ""}`;

export const UPDATE_VIA_IMPORT_SETTING = {
  settingHeader: () => "通过文件导入更新",
  settingDesc: () => "通过导入文件更新应用",
  settingLabel: () => "导入",
  settingContent: () =>
    "此操作将覆盖您现有的应用。请选择文件时务必谨慎。",
  settingActionButtonTxt: () => "导入",
  disabledForGit: () =>
    "此功能不支持已连接 Git 版本控制的应用。请使用 git pull 来更新和同步您的应用。",
};

export const IN_APP_EMBED_SETTING = {
  applicationUrl: () => "应用地址",
  allowEmbeddingLabel: () => "允许嵌入",
  allowEmbeddingTooltip: () =>
    "此应用可在任意域名（包括恶意网站）中嵌入",
  forkApplicationConfirmation: {
    title: () => "允许开发者将此应用派生到其工作区吗？",
    body: () => "派生功能允许开发者将您的应用复制到其工作区",
    cancel: () => "取消",
    confirm: () => "允许派生",
  },
  copy: () => "复制",
  copied: () => "已复制",
  limitEmbeddingLabel: () => "限制嵌入",
  limitEmbeddingTooltip: () => "此应用仅可在已批准的 URL 中嵌入",
  disableEmbeddingLabel: () => "禁止嵌入",
  disableEmbeddingTooltip: () =>
    "此应用无法在互联网任何地方嵌入",
  embed: () => "嵌入",
  embedSnippetTitle: () => "嵌入地址",
  change: () => "修改",
  copiedEmbedCode: () => "嵌入代码已复制到剪贴板",
  embedSize: () => "嵌入尺寸",
  previewEmbeddedApp: () => "预览嵌入效果",
  sectionHeader: () => "分享与嵌入",
  sectionContentHeader: () => "分享",
  sectionHeaderDesc: () => "公开设置、嵌入属性",
  showNavigationBar: () => "显示导航栏",
  forkContentHeader: () => "派生",
  forkLabel: () => "允许应用被派生",
  forkLabelTooltip: () =>
    "派生功能允许开发者将您的应用复制到其工作区",
  upgradeHeading: () =>
    "免费计划支持公开模式下的嵌入。如需将应用设为公开，请联系管理员。",
  upgradeHeadingForInviteModal: () => "公开应用",
  upgradeSubheadingForInviteModal: () =>
    "前往分享设置将应用设为公开，即可轻松将 Appsmith 应用嵌入旧系统",
  privateAppsText: () => "私有应用",
  rampSubtextModal: () =>
    "在企业版中，可嵌入私有 Appsmith 应用并通过 SSO 无缝认证用户",
  rampSubtextSidebar: () =>
    "要嵌入私有 Appsmith 应用并通过 SSO 无缝认证用户，请尝试 ",
  rampLinktext: () => "试用企业版",
  rampLinktextvariant2: () => "企业计划",
  upgradeContent: () => "私有嵌入现已支持于",
  appsmithEnterpriseEdition: () => "Appsmith 企业计划。",
  secondaryHeadingForAppSettings: () =>
    "将应用设为公开，即可将其嵌入旧系统",
  secondaryHeading: () =>
    "免费计划支持公开模式下的嵌入。如需将应用设为公开，请联系管理员。",
  chromeExtensionBannerTitle: (isInstalled: boolean) =>
    isInstalled ? "Appsmith Agents 扩展" : "安装 Chrome 扩展",
  chromeExtensionBannerDescription: () =>
    "为您的团队日常使用的工具带来强大的 AI 助手。",
  chromeExtensionBannerButton: (isInstalled: boolean) =>
    isInstalled ? "扩展设置" : "获取扩展",
};

export const APP_NAVIGATION_SETTING = {
  sectionHeader: () => "导航栏",
  sectionHeaderDesc: () => "自定义导航栏",
  showNavbarLabel: () => "显示导航栏",
  orientationLabel: () => "方向",
  navStyleLabel: () => "样式",
  positionLabel: () => "位置",
  itemStyleLabel: () => "项目样式",
  colorStyleLabel: () => "背景色",
  logoLabel: () => "Logo",
  logoConfigurationLabel: () => "Logo 配置",
  showSignInLabel: () => "显示登录按钮",
  showSignInTooltip: () =>
    "切换是否向未登录用户显示登录按钮。",
  logoUploadFormatError: () => `上传文件必须为 .PNG 或 .JPG 格式。`,
  logoUploadSizeError: () => `上传文件大小必须小于 1MB。`,
  showLogoLabel: () => "显示 Logo",
  showApplicationTitleLabel: () => "显示应用标题",
};

export const LOCK_SIDEBAR_MESSAGE = () => `锁定侧边栏展开`;
export const CLOSE_SIDEBAR_MESSAGE = () => `关闭侧边栏`;

// 数据源 / 新建查询
export const NEW_QUERY_BUTTON_TEXT = () => "新建查询";
export const NEW_API_BUTTON_TEXT = () => "新建 API";
export const NEW_AI_BUTTON_TEXT = () => "新建 AI 查询";
export const GENERATE_NEW_PAGE_BUTTON_TEXT = () => "生成新页面";
export const RECONNECT_BUTTON_TEXT = () => "重新连接";
export const SAVE_BUTTON_TEXT = () => "保存";
export const TEST_BUTTON_TEXT = () => "测试配置";
export const SAVE_AND_AUTHORIZE_BUTTON_TEXT = () => "保存并授权";
export const CONNECT_DATASOURCE_BUTTON_TEXT = () => "连接数据源";
export const CONNECT_DATASOURCE_BUTTON_TEXT_FOR_AGENTS = () => "连接";
export const SAVE_AND_RE_AUTHORIZE_BUTTON_TEXT = () => "保存并重新授权";
export const DISCARD_POPUP_DONT_SAVE_BUTTON_TEXT = () => "不保存";
export const GSHEET_AUTHORISED_FILE_IDS_KEY = () => "userAuthorizedSheetIds";
export const GOOGLE_SHEETS_INFO_BANNER_MESSAGE = () =>
  "Appsmith 需要访问您的 Google Drive 以读取 Google 表格。";
export const GOOGLE_SHEETS_AUTHORIZE_DATASOURCE = () => "授权数据源";
export const GOOGLE_SHEETS_LEARN_MORE = () => "了解更多";
export const DATASOURCE_SCHEMA_NOT_AVAILABLE = () => "无可用结构信息";
export const DATASOURCE_INTERCOM_TEXT = () =>
  "需要帮助设置 Google 表格数据源吗？";
export const GOOGLE_SHEETS_ASK_FOR_SUPPORT = () => "寻求支持";
export const GOOGLE_SHEETS_FILE_PICKER_TITLE = () =>
  "选择要查询的 Google 表格";
export const DATASOURCE_GENERATE_PAGE_BUTTON = () => "生成新页面";
export const FETCHING_DATASOURCE_PREVIEW_DATA = () => "正在加载数据";
export const SCHEMA_PREVIEW_NO_DATA = () =>
  "无数据记录可显示，或表格标题行起始索引不为 1";
export const GSHEET_SPREADSHEET_LABEL = () => "电子表格";
export const GSHEET_SPREADSHEET_LOADING = () => "正在加载电子表格";
export const GSHEET_SHEET_LOADING = () => "正在加载工作表";
export const GSHEET_DATA_LOADING = () => "正在加载字段";
export const GSHEET_SEARCH_PLACEHOLDER = () => "搜索电子表格";

// 布局转换流程
export const CONVERT = () => "转换布局";
export const BUILD_RESPONSIVE = () => "构建响应式应用";
export const BUILD_RESPONSIVE_TEXT = () =>
  "Appsmith 将把您的应用界面转换为自动布局（Auto-layout）——一种专为快速构建移动友好型应用而设计的新模式。";
export const BUILD_FIXED_LAYOUT = () => "使用固定布局";
export const BUILD_FIXED_LAYOUT_TEXT = () =>
  "Appsmith 将把您的应用界面转换为固定布局（Fixed Layout），即默认模式。";
export const USE_SNAPSHOT = () => "使用快照";
export const USE_SNAPSHOT_HEADER = () => "使用快照";
export const DISCARD_SNAPSHOT_HEADER = () => "丢弃快照";
export const SAVE_SNAPSHOT = () =>
  "保存当前布局快照，有效期 5 天";
export const SAVE_SNAPSHOT_TEXT = () =>
  "我们将保存当前布局快照，以便在自动布局不符合预期时回退（当前为测试版）。";
export const CREATE_SNAPSHOT = () => "正在创建快照";
export const CONVERTING_APP = () => "正在转换您的应用";
export const RESTORING_SNAPSHOT = () => "正在撤销更改";
export const REFRESH_THE_APP = () => "刷新应用";
export const CONVERT_ANYWAYS = () => "仍要转换";
export const CONVERSION_SUCCESS_HEADER = () => "转换完成";
export const DISCARD_SNAPSHOT_TEXT = () =>
  "您即将丢弃以下快照：";
export const CONVERSION_SUCCESS_TEXT = () =>
  "请检查所有页面，开始使用新布局";
export const CONVERSION_WARNING_HEADER = () =>
  "转换完成，但需手动调整";
export const CONVERSION_WARNING_TEXT = () =>
  "您可能需要手动调整部分组件的位置";
export const CONVERSION_ERROR_HEADER = () => "转换失败";
export const CONVERSION_ERROR = () =>
  "Appsmith 在尝试转换为自动布局时遇到严重错误";
export const SEND_REPORT = () => "发送错误报告";
export const CONVERSION_ERROR_TEXT = () => "您的应用未作任何更改";
export const DROPDOWN_LABEL_TEXT = () => "目标画布尺寸";
export const CONVERSION_WARNING = () => "转换将改变您的布局";
export const SNAPSHOT_LABEL = () =>
  "如需恢复原始状态，请使用此快照";
export const USE_SNAPSHOT_TEXT = () =>
  "您的应用将完全恢复至转换前的状态。转换后添加的组件、数据源、查询、JS 对象及所有更改将不会保留。";
export const SNAPSHOT_WARNING_MESSAGE = () =>
  "转换后所做的任何更改将不会保留。";
export const CONVERT_TO_FIXED_TITLE = () => "转换为固定布局";
export const CONVERT_TO_FIXED_BUTTON = () => "转换为固定布局（测试版）";
export const CONVERT_TO_AUTO_TITLE = () => "转换为自动布局";
export const CONVERT_TO_AUTO_BUTTON = () => "转换为自动布局（测试版）";
export const SNAPSHOT_BANNER_MESSAGE = () =>
  "确认布局符合预期后再丢弃快照。可随时使用快照回退。";
export const USE_SNAPSHOT_CTA = () => "使用快照";
export const DISCARD_SNAPSHOT_CTA = () => "丢弃快照";
export const MORE_DETAILS = () => "更多详情";
export const CONVERSION_ERROR_MESSAGE_HEADER = () =>
  "请按以下步骤解决此错误：";
export const CONVERSION_ERROR_MESSAGE_TEXT_ONE = () =>
  "检查您的网络连接。";
export const CONVERSION_ERROR_MESSAGE_TEXT_TWO = () =>
  "发送错误报告。报告仅告知我们失败发生，并附上您的邮箱以便联系。";
export const SNAPSHOT_TIME_FROM_MESSAGE = (
  timeSince: string,
  readableDate: string,
) => `快照创建于 ${timeSince} 前（${readableDate}）`;
export const SNAPSHOT_TIME_TILL_EXPIRATION_MESSAGE = (
  timeTillExpiration: string,
) => `当前布局快照将在 ${timeTillExpiration} 后过期`;
export const DISCARD = () => "丢弃";

// showMessage 类型的提示样式选项
export const ALERT_STYLE_OPTIONS = [
  { label: "信息", value: "'info'", id: "info" },
  {
    label: "成功", value: "'success'",
    id: "success",
  },
  { label: "错误", value: "'error'", id: "error" },
  { label: "警告", value: "'warning'", id: "warning" },
];

export const customJSLibraryMessages = {
  ADD_JS_LIBRARY: () => "添加 JS 库",
  REC_LIBRARY: () => "推荐库",
  INSTALLATION_SUCCESSFUL: (accessor: string) =>
    `安装成功。你可以通过 ${accessor} 访问该库`,
  INSTALLATION_FAILED: () => "安装失败",
  INSTALLED_ALREADY: (accessor: string) =>
    `该库已安装。你可以通过 ${accessor} 访问它。`,
  UNINSTALL_FAILED: (name: string) =>
    `无法卸载 ${name}。请稍后再试。`,
  UNINSTALL_SUCCESS: (accessor: string) =>
    `${accessor} 已成功卸载。`,
  LEARN_MORE_DESC: () => "了解更多关于自定义 JS 库的信息",
  UNSUPPORTED_LIB: () => `不支持的库`,
  UNSUPPORTED_LIB_DESC: () =>
    `很抱歉，由于平台限制，此库无法被支持。请尝试安装其他库。`,
  LEARN_MORE: () => `了解更多`,
  REPORT_ISSUE: () => `报告问题`,
  AUTOCOMPLETE_FAILED: (name: string) =>
    `无法为 ${name} 提供代码自动补全功能。`,
  CLIENT_LOAD_FAILED: (url: string) => `加载脚本失败：${url}`,
  LIB_OVERRIDE_ERROR: (name: string) =>
    `库 ${name} 已安装。
    如果你想安装不同版本，请先卸载当前库。`,
  DEFS_FAILED_ERROR: (name: string) =>
    `为 ${name} 生成自动补全定义失败。`,
  IMPORT_URL_ERROR: (url: string) =>
    `无法安装位于 ${url} 的脚本。`,
  NAME_COLLISION_ERROR: (accessors: string) =>
    `检测到名称冲突：${accessors}`,
};

// 商业版升级页面
export const MOVE_TO_BUSINESS_EDITION = (trailingChar: string) =>
  `升级到商业版${trailingChar ? trailingChar : ""}`;

// 数据源环境
export const START_SWITCH_ENVIRONMENT = (environment: string) =>
  `正在切换环境至 ${environment.toLowerCase()}，并运行所有关联的页面加载操作`;
export const SWITCH_ENVIRONMENT_SUCCESS = (environment: string) =>
  `已成功切换至 ${environment.toLowerCase()} 环境`;
export const SWITCH_ENV_DISABLED_TOOLTIP_TEXT: () => string =
  () => "要使用数据源的多环境功能，请尝试我们的 ";

export const TEST_DATASOURCE_SUCCESS = (
  datasourceName: string,
  environmentName: string,
) => {
  return environmentName
    ? `测试成功，${datasourceName} 的 ${environmentName.toLowerCase()} 环境配置正确。`
    : `测试成功，${datasourceName} 配置正确。`;
};

export const TEST_DATASOURCE_ERROR = () =>
  "测试失败，无法建立连接";

// 相机组件
export const DEFAULT_CAMERA_LABEL = () => "默认手机摄像头";
export const DEFAULT_CAMERA_LABEL_DESCRIPTION = () =>
  "移动端用户的默认选项。其他设备不可用";
export const FRONT_CAMERA_LABEL = () => "前置（自拍）";
export const BACK_CAMERA_LABEL = () => "后置（主摄）";

// 颜色选择器
export const FULL_COLOR_PICKER_LABEL = () => "完整颜色选择器";

// 列选择弹窗
export const EDIT_FIELDS = () => "编辑字段";
export const FIELDS_CONFIGURATION = () => "字段配置";
export const SAVE_CHANGES = () => "保存更改";
export const COLUMN_TYPE = () => "列类型";
export const COLUMN_NAME = () => "列名";
export const EDIT_FIELDS_DISABLED_TOOLTIP_TEXT = () =>
  "请选择一个表格以编辑字段";

export const SAVE_CHANGES_DISABLED_TOOLTIP_TEXT = () =>
  "至少需要选择 1 个字段才能保存";

export const NO_CONNECTABLE_WIDGET_FOUND = () =>
  "请添加一个包含数据的表格或列表组件以获取值";

export const CONNECT_BUTTON_TEXT = () => "连接数据";

export const NO_FIELDS_ADDED = () => "未添加任何字段";

// 一键绑定控件
export const DATASOURCE_DROPDOWN_OPTIONS = {
  CONNECT_TO_QUERY: () => "连接到查询",
  CONNECT_TO: () => "连接到",
  CHOOSE_DATASOURCE_TO_CONNECT: () => "选择要连接的数据源",
  CREATE_OR_EDIT_RECORDS: () => "创建或编辑记录",
  WRITE_JSON_SCHEMA: () => "编写 JSON 模式",
  SELECT_A_DATASOURCE: () => "选择一个数据源",
  CONNECT_DATA: () => "连接数据",
  OTHER_ACTIONS: () => "其他操作",
};

export const COMMUNITY_TEMPLATES = {
  tabTitle: () => "展示区",
  cancel: () => "取消",
  publishSuccessPage: {
    title: () => "已在 Appsmith 社区上线",
    description: () =>
      "此应用已在社区作为模板发布，供其他用户复制和再创作。",
    viewTemplateButton: () => "查看模板",
  },
  publishFormPage: {
    title: () => "发布到社区",
    footer: {
      publishButton: () => "发布到社区",
      tnCText: () =>
        "我理解发布此应用将允许我工作区外的用户将其复制到他们自己的工作区。",
    },
    preview: {
      thumbnail: () => "缩略图将自动生成",
    },
    templateForm: {
      titleInputLabel: () => "标题",
      titleInputPlaceholder: () => "模板标题",
      titleRequiredError: () => `请输入标题`,

      excerptInputLabel: () => "摘要",
      excerptInputPlaceholder: () => "一行简短描述",

      descriptionInputLabel: () => "描述",
      descriptionInputPlaceholder: () => "模板说明",

      useCasesInputLabel: () => "应用场景",
      useCasesInputPlaceholder: () => "选择应用场景",
    },
    authorDetails: {
      title: () => "作者信息",
      displayNameLabel: () => "显示名称",
      displayNamePlaceholder: () => "显示名称",
      nameRequiredError: () => `请输入名称`,

      emailLabel: () => "邮箱",
      emailPlaceholder: () => "邮箱",
    },
    applicationSettings: {
      title: () => "应用设置",
      publicSetting: () => "设为公开应用",
      forkableSetting: () => "允许他人复制",
    },
    publishedInfo: {
      title: () => "哪些内容会被发布？",
      correct: [
        () => "组件及其属性",
        () => "查询与 JS 对象",
        () => "数据源类型",
      ],
      incorrect: [
        () => "数据源凭证",
        () => "API 认证信息",
        () => "环境变量",
        () => "Git 凭据",
      ],
    },
    publishedFailedError: () => "无法发布",
  },
  modals: {
    unpublishedInfo: {
      title: () => "发布到 Appsmith 社区",
      description: () =>
        "将此应用发布到 Appsmith 社区，供公众查看、复制和再创作。",
      publishBtn: () => "开始发布",
    },
    publishedInfo: {
      title: () => "已在 Appsmith 社区上线！",
      description: () =>
        "此应用已在社区作为模板发布，供其他用户复制和再创作。",
      viewTemplate: () => "查看模板",
    },
  },
};

// 临时数据状态提示
export const EMPTY_TABLE_TITLE_TEXT = () => "空表格";
export const EMPTY_SCHEMA_TITLE_TEXT = () => "空结构";
export const EMPTY_TABLE_MESSAGE_TEXT = () =>
  "没有可显示的数据记录";
export const EMPTY_SCHEMA_MESSAGE_TEXT = () =>
  "没有可显示的结构记录";
export const NO_COLUMNS_MESSAGE_TEXT = () => "没有可显示的列";
export const LOADING_RECORDS_TITLE_TEXT = () => "正在加载列";
export const LOADING_SCHEMA_TITLE_TEXT = () => "正在加载结构";
export const LOADING_RECORDS_MESSAGE_TEXT = () => "可能需要几秒钟";
export const FAILED_RECORDS_TITLE_TEXT = () => "加载数据源失败";
export const FAILED_RECORDS_MESSAGE_TEXT = () =>
  "请检查数据源配置后重试。";
export const DATASOURCE_SWITCHER_MENU_GROUP_NAME = () => "选择一个数据源";
export const CANT_SHOW_SCHEMA = () =>
  "我们无法为此数据源显示结构";
export const COLUMNS_TITLE = () => "列";
export const COLUMNS_SEARCH_PLACEHOLDER = (tableName: string) =>
  `在 ${tableName} 中搜索列`;
export const NO_ACCESS_TITLE_TEXT = () =>
  "你没有访问此数据源的权限";
export const NO_ACCESS_MESSAGE_TEXT = () =>
  "请联系你的工作区管理员以获取访问权限";

export const DATA_PANE_TITLE = () => "你工作区中的数据源";
export const DATASOURCE_LIST_BLANK_DESCRIPTION = () =>
  "连接一个数据源以编写你的第一个查询";
export const DATASOURCE_BLANK_STATE_MESSAGE = () => "暂无数据源";
export const DATASOURCE_BLANK_STATE_CTA = () => "接入你的数据";

// 创建新应用中间步骤
export const CREATE_NEW_APPS_STEP_TITLE = () => "你想如何开始？";
export const CREATE_NEW_APPS_STEP_SUBTITLE = () =>
  "选择适合你的方式，让我们一起打造你的应用。";
export const START_FROM_TEMPLATE_TITLE = () => "从模板开始";
export const START_FROM_TEMPLATE_SUBTITLE = () =>
  "从特定场景的应用模板起步。我们将引导你定制应用。";
export const START_FROM_SCRATCH_TITLE = () => "从零开始";
export const START_FROM_SCRATCH_SUBTITLE = () =>
  "从空白画布开始构建应用。自由设计每一个细节。";
export const START_WITH_DATA_TITLE = () => "从数据开始";
export const START_WITH_DATA_SUBTITLE = () =>
  "先连接你的数据，轻松构建功能型应用。";
export const START_WITH_TEMPLATE_CONNECT_HEADING = () => "选择一个模板";
export const START_WITH_TEMPLATE_CONNECT_SUBHEADING = () =>
  "从下方选择一个选项，开启你的应用构建之旅！";

export const EDITOR_PANE_TEXTS = {
  queries_tab: () => "查询",
  js_tab: () => "JS",
  ui_tab: () => "UI",
  query_blank_state: () => "暂无查询",
  js_blank_state: () => "暂无 JS 对象",
  query_blank_state_description: () =>
    "编写你的第一个查询或 API 以访问数据",
  js_blank_state_description: () =>
    "使用 JS 转换数据或编写业务逻辑",
  widget_blank_state_description: () =>
    "拖放 UI 元素来创建你的应用",
  query_add_button: () => "新建查询 / API",
  js_add_button: () => "新建 JS 对象",
  js_blank_object_item: () => "空白 JS 对象",
  widget_add_button: () => "新增 UI 元素",
  query_create_tab_title: () => "从以下位置创建新查询",
  widgets_create_tab_title: () => "拖放 UI 元素",
  js_create_tab_title: () => "从以下位置创建 JS 对象",
  js_create_modules: (isBeta: boolean) =>
    `JS 模块 ${isBeta ? "（Beta）" : ""}`,
  queries_create_from_existing: () => "数据源",
  queries_create_new: () => "快捷操作",
  queries_create_modules: (isBeta: boolean) =>
    `查询模块 ${isBeta ? "（Beta）" : ""}`,
  loading_building_blocks: () => "正在加载构建模块",
  empty_search_result: (type: string) => `没有匹配的 ${type}`,
  search_objects: {
    jsObject: () => "JS 对象",
    queries: () => "查询",
    datasources: () => "数据源",
  },
};

export const PARTIAL_IMPORT_EXPORT = {
  export: {
    modalHeading: () => "导出",
    modalSubHeading: () => "从页面中选择要导出的实体",
    cta: () => "导出所选实体",
    sections: {
      jsObjects: () => "JS 对象",
      databases: () => "数据库",
      queries: () => "查询",
      customLibs: () => "自定义库",
      widgets: () => "组件",
    },
  },
  import: {
    modalHeading: () => "导入",
    modalSubheading: () => "从文件导入部分应用内容",
  },
};

export const CUSTOM_WIDGET_FEATURE = {
  addEvent: {
    addCTA: () => "添加",
    cancelCTA: () => "取消",
    addEventCTA: () => "添加事件",
    nameLabel: () => "名称",
    errors: {
      restricted: () => "事件名称受限",
      duplicate: () => "事件名称已存在",
    },
  },
  editSource: {
    editSourceCTA: () => "编辑源码",
    goToSourceCTA: () => "前往源码编辑器",
  },
  builder: {
    header: () => "自定义组件构建器",
    close: () => "关闭",
    connectionLost: () =>
      "因取消选择自定义组件导致连接中断。请重新选中该组件以继续编辑。",
    editor: {
      css: {
        contextTooltipScss: () => "支持 SCSS 语法。",
        contextTooltipVariables: () => "你可以使用以下 CSS 变量。",
        placeholder: () =>
          "/* 你可以通过 var(--appsmith-model-<属性名>) 访问模型中的字符串和数字属性 */",
      },
      html: {
        placeholder: () =>
          "<!-- 无需编写 html、head、body 标签，由组件自动处理 -->",
      },
      js: {
        placeholder: () =>
          "// 无需编写 window onLoad，由组件自动处理",
      },
    },
  },
  templateKey: {
    blank: () => "空白",
    vanillaJs: () => "原生 JS",
    react: () => "React",
    vue: () => "Vue",
  },
  template: {
    modal: {
      header: () => "你确定吗？",
      body: () =>
        "这将替换 HTML、CSS 和 JS 文件中的当前更改。",
      successCTA: () => "替换",
      cancelCTA: () => "取消",
    },
    buttonCTA: () => "模板",
    revert: () => "恢复原始内容",
  },
  layout: {
    tab: () => "标签页",
    split: () => "分屏",
  },
  referrences: {
    title: () => "引用参考",
    tooltip: {
      open: () => "打开引用参考",
      close: () => "关闭引用参考",
    },
    liveModel: {
      helpMessage: [
        () => "- 在 JavaScript 中使用 `appsmith.model` 访问你的模型",
        () =>
          "- 使用 `appsmith.updateModel()` 从 JavaScript 更新你的模型",
      ],
      label: () => "实时模型",
    },
    events: {
      helpMessage: [
        () =>
          "- 使用 `appsmith.triggerEvent(<事件名>)` 触发事件",
        () =>
          "- `appsmith.triggerEvent()` 也接受上下文数据作为第二个参数",
      ],
      label: () => "事件",
      emptyMessage: () =>
        "你尚未创建任何事件。请返回应用编辑器为该自定义组件添加事件。",
    },
    help: {
      message: () =>
        "了解自定义组件的工作原理，以及如何在此组件内访问应用其他部分的数据。",
      buttonCTA: () => "文档",
    },
  },
  debugger: {
    title: () => "控制台",
    emptyMessage: () => "错误和日志将显示在此处",
    helpDropdown: {
      stackoverflow: () => "搜索 StackOverflow",
    },
    noOnReadyWarning: (url: string) =>
      `缺少 appsmith.onReady() 函数调用。请在 'appsmith.onReady()' 内初始化你的组件，以确保自定义组件正常工作。更多信息：${url}`,
  },
  preview: {
    eventFired: () => "事件已触发：",
    modelUpdated: () => "模型已更新",
  },
};

export const WIDGET_PANEL_EMPTY_MESSAGE = () =>
  "找不到名为的 UI 元素";

export const UI_ELEMENT_PANEL_SEARCH_TEXT = () => "搜索 UI 元素";

export const HTTP_PROTOCOL_INPUT_PLACEHOLDER = () => `选择 HTTP 协议`;

export const ADD_PAGE_FROM_TEMPLATE_MODAL = {
  title: () => "从模板添加页面",
  buildingBlocksTitle: () => "构建模块",
};

export const HEADER_TITLES = {
  DATA: () => "数据",
  PAGES: () => "页面",
  EDITOR: () => "编辑器",
  SETTINGS: () => "设置",
  LIBRARIES: () => "库",
};

export const PASTE_FAILED = (str: string): string => `粘贴失败！${str}`;

export const CREATE_A_NEW_ITEM = (item: string) => `创建新的 ${item}`;

export const MAXIMIZE_BUTTON_TOOLTIP = () =>
  `将代码编辑器全屏展开`;
export const MINIMIZE_BUTTON_TOOLTIP = () => `在 UI 旁边打开代码编辑器`;
export const SPLITPANE_ANNOUNCEMENT = {
  TITLE: () => "代码与 UI 并排显示",
  DESCRIPTION: () =>
    "一边参考旁边的 UI，一边编写查询和 JS 函数！这是测试版功能，我们将根据你的反馈持续优化。",
};

export const CANVAS_VIEW_MODE_TOOLTIP = (shortcutKey: string) =>
  `💡 按住 ${shortcutKey} 并点击组件即可切换到 UI 模式。`;

export const EMPTY_CANVAS_HINTS = {
  DRAG_DROP_WIDGET_HINT: () => "在此处拖放一个组件",
  DRAG_DROP_BUILDING_BLOCK_HINT: {
    TITLE: () => "拖放一个构建模块",
    DESCRIPTION: () => "使用功能模块，几秒钟内打造可运行的应用",
  },
};

export const BETA_TAG = () => `测试版`;

export const BUTTON_WIDGET_DEFAULT_LABEL = () => "执行操作";

export const PAGE_ENTITY_NAME = "页面";

export const EMPTY_DATASOURCE_TOOLTIP_SIDEBUTTON = () =>
  "创建一个数据源，为你的应用提供数据支持。";

export const FIELD_REQUIRED_MESSAGE = () => `此字段为必填项`;

export const PREPARED_STATEMENT_WARNING = {
  MESSAGE: () =>
    "当前已启用预处理语句，这可能导致查询出错。请关闭后重试查询。",
  LINK: () => "打开设置",
};

export const JS_EDITOR_SETTINGS = {
  TITLE: () => "设置",
  ON_LOAD_TITLE: () => "选择函数运行行为",
};

export const CUSTOM_WIDGET_BUILDER_TAB_TITLE = {
  AI: () => "AI",
  HTML: () => "HTML",
  STYLE: () => "样式",
  JS: () => "JavaScript",
};

export const REQUEST_NEW_INTEGRATIONS = {
  UNABLE_TO_FIND: () => "找不到你需要的集成？",
  REQUEST_NEW_BUTTON: () => "申请新集成",
  REQUEST_BUTTON: () => "申请集成",
  CANCEL_BUTTON: () => "取消",
  REQUEST_MODAL_HEADING: () => "申请新集成",
  REQUEST_MODAL_INTEGRATION: {
    LABEL: () => "集成名称",
    PLACEHOLDER: () => "例如：Zendesk、JIRA、Slack 等",
    NAME: "integration",
    ERROR: () => "请输入集成名称",
  },
  REQUEST_MODAL_USECASE: {
    LABEL: () => "该集成将如何帮助你？",
    PLACEHOLDER: () =>
      "例如：整理客户数据或自动化生成报告。",
    NAME: "useCase",
  },
  REQUEST_MODAL_EMAIL: {
    LABEL: () => "邮箱",
    DESCRIPTION: () =>
      "我们将仅用此邮箱跟进你的请求。",
    NAME: "email",
    ERROR: () => "请输入邮箱",
  },
  SUCCESS_TOAST_MESSAGE: () => "感谢提交！我们正在评估你的请求。",
};

export const PREMIUM_DATASOURCES = {
  RELEVANT_EMAIL_DESCRIPTION: (integrationName: string) =>
    `准备连接 ${integrationName} 了吗？此功能属于我们的高级套餐。预约一次通话，我们的团队将为你推荐最适合的方案。期待助你顺利起步！`,
  NON_RELEVANT_EMAIL_DESCRIPTION: (integrationName: string) =>
    `准备连接 ${integrationName} 了吗？此功能属于我们的高级套餐。只需留下邮箱，我们将尽快联系你，帮你找到合适的方案。`,
  LEARN_MORE: () => "了解更多高级功能",
  SCHEDULE_CALL: () => "预约通话",
  SUBMIT: () => "提交",
  SUCCESS_TOAST_MESSAGE: () =>
    "感谢提交！Appsmith 团队将很快与你联系。",
  FORM_EMAIL: {
    LABEL: () => "邮箱",
    DESCRIPTION: () =>
      "我们将仅用此邮箱跟进你的请求。",
    NAME: "email",
    ERROR: () => "请输入邮箱",
  },
  PREMIUM_TAG: () => "高级",
  SOON_TAG: () => "即将推出",
  COMING_SOON_SUFFIX: () => "即将推出",
  COMING_SOON_DESCRIPTION: () =>
    "此集成功能正在开发中。在下方提交你的邮箱，上线后我们将第一时间通知你。",
  NOTIFY_ME: () => "通知我",
};

export const DATASOURCE_SECURE_TEXT = () =>
  `连接数据源时，你的密码会通过 AES-256 加密，且我们绝不会存储你的任何数据。`;

export const TABLE_LOADING_RECORDS = () => "正在加载记录";

export const TABLE_LOAD_MORE = () => "加载更多";

export const UPCOMING_SAAS_INTEGRATIONS = () => "即将推出的 SaaS 集成";

export const NO_SEARCH_COMMAND_FOUND_EXTERNAL_SAAS = () =>
  "没有匹配你搜索的操作";

export const ADD_CUSTOM_ACTION = () => "添加自定义操作";

export const ADD_CUSTOM_GRAPHQL_ACTION = () => "添加自定义 GraphQL 操作";

export const CONFIG_PROPERTY_COMMAND = () => "命令";

export const CUSTOM_ACTION_LABEL = () => "自定义操作";

export const CUSTOM_GRAPHQL_ACTION_LABEL = () => "自定义 GraphQL 操作";

export const AUTH_LOGIN_TOO_MANY_ATTEMPTS = () =>
  "登录尝试次数过多，请稍后再试。";
export const AUTH_ACCOUNT_SUSPENDED_FOR_RATE_LIMIT = () =>
  "你的账户已被暂停 24 小时。请重置密码以继续使用。";
export const AUTH_INVALID_CREDENTIALS = () =>
  "提供的凭据无效。请确认输入是否正确？";
export const AUTH_UNAUTHORIZED = () => "未授权访问";
export const AUTH_NOT_LOGGED_IN = () =>
  "你尚未登录。请使用注册邮箱登录，或注册新账号。";
export const AUTH_RESET_PASSWORD_REQUEST_INVALID = () =>
  '未找到该邮箱的密码重置请求。请通过“忘记密码”按钮发起新请求以重置密码。';
export const AUTH_LOGIN_METHOD_NOT_SUPPORTED = () =>
  "不支持通过此方式登录。";
export const AUTH_ACCOUNT_LOCKED = () =>
  "因多次登录失败，账户已被临时锁定。请稍后再试。";
export const AUTH_SESSION_INVALID = () =>
  "用户会话无效。请退出并重新登录。";

// 注册与邮箱验证
export const EMAIL_VERIFICATION_NOT_ENABLED = () =>
  "未启用邮箱验证";
export const GOOGLE_RECAPTCHA_FAILED = () =>
  "Google reCAPTCHA 验证失败";
export const PASSWORD_INSUFFICIENT_STRENGTH = () =>
  "密码强度不足";

export const PLUGIN_NOT_INSTALLED = () =>
  "升级你的套餐以解锁这些集成功能。";

// 多组织登录页脚文案
export const MULTI_ORG_FOOTER_NOT_RIGHT_ORG_LEFT_TEXT = () =>
  "不是正确的组织？";
export const MULTI_ORG_FOOTER_NOT_RIGHT_ORG_RIGHT_TEXT = () =>
  "输入其他 URL";

export const MULTI_ORG_FOOTER_NOT_PART_OF_ORG_LEFT_TEXT = () =>
  "不属于该组织？";
export const MULTI_ORG_FOOTER_NOT_PART_OF_ORG_RIGHT_TEXT = () => "注册账号";

export const MULTI_ORG_FOOTER_CREATE_ORG_LEFT_TEXT = () =>
  "想创建自己的组织？";
export const MULTI_ORG_FOOTER_CREATE_ORG_RIGHT_TEXT = () =>
  "创建组织";

export const PENDING_INVITATIONS = () => "待处理的邀请";