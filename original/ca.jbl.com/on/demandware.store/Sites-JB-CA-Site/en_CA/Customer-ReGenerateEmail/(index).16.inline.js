(function (app) {
  app.constants = {
    UPDATE_PAYMENT_METHOD: false,
    AVAIL_STATUS_IN_STOCK: "IN_STOCK",
    AVAIL_STATUS_PREORDER: "PREORDER",
    AVAIL_STATUS_BACKORDER: "BACKORDER",
    AVAIL_STATUS_NOT_AVAILABLE: "NOT_AVAILABLE",
    PI_METHOD_GIFT_CERTIFICATE: "GIFT_CERTIFICATE",
    POSTAL_CODE_PATTERN:
      "^[ABCEGHJKLMNPRSTVXYabceghjklmnprstvxy]{1}[0-9]{1}[A-Za-z]{1} *[0-9]{1}[A-Za-z]{1}[0-9]{1}$",
    EXCLUDED_POST_CODES: "",
    IS_EMEA: false,
    IS_APAC: false,
    IS_AMERICA: true,
    IS_BR: false,
    IS_JP: false,
    IS_CL: false,
    IS_CO: false,
    IS_PE: false,
    IS_PA: false,
    IS_MX: false,
    IS_GT: false,
    IS_CR: false,
    IS_AR: false,
    IS_UY: false,
    IS_NZ: false,
    PHONE_REG: "^(([0-9]{3})(-)([0-9]{3})(-)([0-9]{4}))$",
    DOB_REG: "^(0?[1-9]|[12][0-9]|3[01])/(0?[1-9]|1[012])/((19|20)\\d\\d)",
    CHECKOUT_ERR_MSG: "",
    PLACE_STREET_NO: false,
    INSTANCE_TYPE: "PRODUCTION_SYSTEM",
    COUNTRYCODE: "CA",
  };
  app.resources = {
    SHIP_QualifiesFor: "This shipment qualifies for",
    CC_LOAD_ERROR: "Couldn't load credit card!",
    REG_ADDR_ERROR: "Couldn't Load Address",
    BONUS_PRODUCT: "Bonus Product",
    BONUS_PRODUCTS: "Bonus Product(s)",
    SELECT_BONUS_PRODUCTS: "Select Bonus Products",
    SELECT_BONUS_PRODUCT: "Select",
    BONUS_PRODUCT_MAX:
      "The maximum number of bonus products have been selected.  Please remove one in order to add additional bonus products.",
    SIMPLE_SEARCH: "Search",
    SUBSCRIBE_EMAIL_DEFAULT: "Email Address",
    CURRENCY_SYMBOL: "C$",
    MISSINGVAL: "Please Enter {0}",
    SERVER_ERROR: "Server connection failed!",
    MISSING_LIB: "jQuery is undefined.",
    BAD_RESPONSE: "Bad response, Parser error",
    INVALID_PHONE:
      "Please enter a 8-16 digit phone number in the following format '123456789'. (Numbers only)",
    INVALID_DOB: "You must provide a valid Date of Birth",
    INVALID_EMAIL: "The email address is invalid.",
    ENTER_FIRST_NAME: "Please enter a valid first name.",
    ENTER_LAST_NAME: "Please enter a valid last name.",
    ENTER_COMPANY: "Please enter a valid Company",
    ADDRESS_MAX_LENGTH:
      "We're sorry, your street & house number can only contain a maximum of 35 characters",
    NAME_MAX_LENGTH:
      "We're sorry, your first & last name should be less than 40 characters",
    FIRSTNAME_PARSE_ERROR: "Please enter a first name",
    streetname_invalid_error: "streetname.invalid.error",
    LASTNAME_PARSE_ERROR: "Please enter a last name",
    DOCUMENT_NUMBER_ERROR: "RUT format must be xxxxxxxx-x without periods",
    DOCUMENT_NUMBER_RUT_ERROR: "RUT format must be xxxxxxxx-x without periods",
    ENTER_HOUSENO: "address.houseNoError",
    ENTER_CITY: "Please enter a City",
    REMOVE: "Remove",
    QTY: "Qty",
    EMPTY_IMG_ALT: "Remove",
    COMPARE_BUTTON_LABEL: "Compare Items",
    COMPARE_CONFIRMATION:
      "This will remove the first product added to compare.  Is that OK?",
    COMPARE_REMOVE_FAIL: "Unable to remove item from list",
    COMPARE_ADD_FAIL: "Unable to add item to list",
    ADD_TO_CART_FAIL: "Unable to add item '{0}' to cart ",
    REGISTRY_SEARCH_ADVANCED_CLOSE: "Close Advanced Search",
    SHIPPING_METHODS: "Please select a shipping method",
    GIFT_CERT_INVALID: "Invalid Gift Certificate Code",
    GIFT_CERT_BALANCE: "Your current gift certificate balance is ",
    GIFT_CERT_AMOUNT_INVALID:
      "Gift Certificate can only be purchased with a minimum of 5 and maximum of 5000",
    GIFT_CERT_MISSING: "Please enter a gift certificate code.",
    COUPON_CODE_MISSING: "Please Enter a Coupon Code",
    COOKIES_DISABLED:
      "Your browser currently is not set to accept Cookies. Please turn it on or check if you have another program set to block cookies.",
    BML_AGREE_TO_TERMS: "You must agree to the terms and conditions",
    CHAR_LIMIT_MSG: "You have {0} characters left out of {1}",
    CONFIRM_DELETE: "Do you want to remove this {0}?",
    TITLE_GIFTREGISTRY: "gift registry",
    TITLE_ADDRESS: "address",
    TITLE_CREDITCARD: "credit card",
    TITLE_REG_PRODUCT: "registered product",
    SERVER_CONNECTION_ERROR: "Server connection failed!",
    IN_STOCK_DATE: "The expected in-stock date is {0}.",
    INIFINITESCROLL: "Show All",
    STORE_NEAR_YOU: "What's available at a store near you",
    SELECT_STORE: "Select Store",
    SELECTED_STORE: "Selected Store",
    PREFERRED_STORE: "Preferred Store",
    SET_PREFERRED_STORE: "Set Preferred Store",
    ENTER_ZIP: "Enter Zip Code",
    INVALID_ZIP: "You must enter a valid postal code",
    EXCLUDED_ZIP: "Shipping to your location is not supported",
    SEARCH: "Search",
    CHANGE_LOCATION: "Change Location",
    CONTINUE_WITH_STORE: "Continue with preferred store",
    CONTINUE: "Continue",
    SEE_MORE: "See More Stores",
    SEE_LESS: "See Less Stores",
    SELECT_PRODUCT_SUBCAT: "Select Product Sub-Category",
    SELECT_PRODUCT: "Select Product",
    SELECT_SUBCAT: "Select Sub-Category",
    SELECT_CATEGORY_REQUIRED: "Please select a category",
    SELECT_OPTIONAL: "(optional)",
    STORE_ENTER_ZIP: "Please enter a valid 5-digit zip code",
    STORE_NO_STORES_FOUND:
      "We're sorry - no resellers can be found for the selected criteria.",
    SOLD_OUT: "Sold Out",
    COMING_SOON: "Coming Soon",
    VIEW_DETAILS: "View Details",
    BACK_ORDER: "Back Order",
    PRE_ORDER: "Pre-order today",
    INVALID_DATE: "Please enter a valid purchase date.",
    FUTURE_DATE: "Please do not select a future date.",
    I_AGREE: "I Agree",
    I_AGREE_TITLE: null,
    HIDE_MSG: "Hide",
    SPAREPART_ERROR_TITLE: "We are sorry",
    ACCOUNT_EXPIRE_SIGNIN: "Sign In",
    ACCOUNT_EXPIRE_CONTINUE: "Continue Shopping",
    ACCOUNT_EXPIRE_EXPIRED: "Your session has expired.",
    ACCOUNT_EXPIRE_EXPIRED_DESC:
      "Your account has been automatically logged out.<br/>If you wish to continue shopping, please click the Sign In button bellow.",
    ACCOUNT_EXPIRE_ABOUTTOEXPIRE: "Your session is about to expire.",
    ACCOUNT_EXPIRE_ABOUTTOEXPIRE_DESC:
      "If you would like to continue shopping, click the button below.<br/>Otherwise, your account will automatically log out in {0} for your protection.",
    ACCOUNT_EXPIRE_MINUTE: "minute",
    ACCOUNT_EXPIRE_MINUTES: "minutes",
    NOT_MATCH_EMAIL: "Does not match email",
    NOT_MATCH_PASS: "Does not match password",
    FAQ_HELPFUL: "Was this helpful?",
    FAQ_THANKS: "Thanks for your feedback",
    FAQ_NOSEARCH: "No FAQs for your search",
    FAQ_PAGE: "Page",
    UPS_TIME_STRING:
      "Order by <b>## on $$</b> with Free @@ Shipping, estimated delivery by <b> ~~ </b>",
    ADD_TO_CART: "Add to Cart",
    SAVE: "Save",
    ALPHA_NUMERIC: "This value should be alphanumeric.",
    PAY_NOW: "PAY NOW",
    regionLabel: "Region",
    stateLabel: "State",
    cityLabel: "City",
    mienvioEmptyShippingMethodError:
      "Currently shipping services are not available for the entered address, Please change the address to proceed.",
    installmentTitle: "Até {month}x de R$ {amount}",
    installment1TitleMX: "tile.installment1",
    SAVE_MESSAGE_PERCENT: "Save {value}%",
    SAVE_MESSAGE_VALUE: "Save",
    EMAIL_DO_NOT_REPLY: "Do not reply. This is an automated response",
    EMAIL_CONFIRMATION_ORGORDERNO: "Original Order #: {0}",
    EMAIL_CONFIRMATION_RA: "Return Authorization Number: {0}",
    EMAIL_SALUTION: "Dear {0},",
    EMAIL_REFUND_EXPIRATION:
      "We have received your request to return your product for a refund. Your Return Authorization number is {0}. ",
    EMAIL_SHIPPING_LABEL_INFO_STEP: "email.shipping.label.info.step",
    EMAIL_SHIPPING_LABEL_INFO_STEP1A: "email.shipping.label.info.step1a",
    EMAIL_SHIPPING_LABEL_INFO_STEP1B: "email.shipping.label.info.step1b",
    EMAIL_SHIPPING_LABEL_INFO_STEP2A: "email.shipping.label.info.step2a",
    EMAIL_SHIPPING_LABEL_INFO_STEP2B: "email.shipping.label.info.step2b",
    EMAIL_SHIPPING_LABEL_INFO_STEP2C: "email.shipping.label.info.step2c",
    EMAIL_SHIPPING_LABEL_INFO_STEP3: "email.shipping.label.info.step3",
    EMAIL_INSTRUCTION_SHIPPING_LABEL_STEP1:
      "email.instruction.shipping.label.step1",
    EMAIL_INSTRUCTION_SHIPPING_LABEL_STEP2:
      "email.instruction.shipping.label.step2",
    EMAIL_INSTRUCTION_SHIPPING_LABEL_STEP3:
      "email.instruction.shipping.label.step3",
    EMAIL_INSTRUCTION_SHIPPING_LABEL_STEP4:
      "email.instruction.shipping.label.step4",
    EMAIL_IMPORTANT: "email.important",
    EMAIL_ORDERNO: "Order No.",
    EMAIL_ITEM: "Item",
    EMAIL_DESCRIPTION: "Description",
    EMAIL_PRICE: "Your Price",
    EMAIL_QTY: "Quantity",
    EMAIL_EXTENDED_PRICE: "Price",
    EMAIL_TOTAL_PRICE: "Total Order Value: ",
    EMAIL_PACKING_NOTICE:
      "After receiving your return, it takes up to 5-10 business days to evaluate the unit, confirm the reason for return, and process the replacement. When it has shipped, we will send you an email with the tracking number. Note:  If the problem cannot be duplicated, the same unit will be returned and the RA will be canceled. ",
    EMAIL_WHITELIST_STEP1: "email.whitelist.step1",
    EMAIL_WHITELIST_STEP2: "email.whitelist.step2",
    EMAIL_CONFIRMATION_RO: "RO#: {0}",
    EMAIL_CONFIRMATION_RADELIVERYNO: "RA Delivery #: {0}",
    EMAIL_REPLACEMENT_EXPIRATION:
      "We are pleased to confirm that your request to exchange your product has been processed. Your Return Authorization number is {0}    ",
    EMAIL_GUARANTEE:
      "We are confident that you will be satisfied with your replacement product and hope that it will exceed your expectations.",
    EMAIL_REFUND_PROCESS_NOTICE:
      "It takes up to 5-10 business days to process the refund after we receive your product. Please note that it will take additional time for your financial institution to post the credit back to your account.",
    EMAIL_INSTRUCTION_NO_LABEL_US_STEP1A:
      "email.instruction.no.label.us.step1a",
    EMAIL_INSTRUCTION_NO_LABEL_US_STEP1B:
      "email.instruction.no.label.us.step1b",
    EMAIL_INSTRUCTION_NO_LABEL_US_STEP2: "email.instruction.no.label.us.step2",
    EMAIL_INSTRUCTION_NO_LABEL_US_END:
      "<p><b>Step 3</b>: Drop off the package at a UPS location</p>",
    EMAIL_INSTRUCTION_SEND_UNIT: "Please send your unit to:",
    EMAIL_INSTRUCTION_ATTN: "Attno: {0}",
    EMAIL_INSTRUCTION_STEP1: "email.instruction.step1",
    EMAIL_INSTRUCTION_STEP2: "email.instruction.step2",
    EMAIL_INSTRUCTION_SHIPPING_NO_LABEL_STEP1:
      "email.instruction.shipping.no.label.step1",
    EMAIL_INSTRUCTION_SHIPPING_NO_LABEL_STEP2:
      "email.instruction.shipping.no.label.step2",
    EMAIL_INSTRUCTION_SHIPPING_NO_LABEL_STEP3:
      "email.instruction.shipping.no.label.step3",
    EMAIL_PA_CONFIRMATION:
      "We are pleased to confirm that your request for a credit has been processed. Your confirmation number is {0}",
    EMAIL_PA_PROCESS_NOTICE:
      "It takes up to 5-10 business days to process the refund. Please note that it will take additional time for your financial institution to post the credit back to your account.",
    BRAZIL_CPF: "profile.cpf",
    SUGGEST_PRICE_LABEL: "Suggested price",
    PRODUCTLIMIT_EXTEND: "global.productlimit.msg",
    REFURBISHED_LABEL: "Refurbished",
    DOTPAY_LABEL: "billing.paymenttype.dotpay",
    PAYU_IN_LABEL: "Card/Netbanking/Wallet",
    ORIGINAL_ADDRESS: "Original address",
    SUGGESTED_ADDRESS: "Suggested address",
    SUGGESTED_ADDRESSES: "Suggested addresses",
    PZ_EMAIL_SUB: "I designed this on location.host!",
    PZ_SHARE_TEXT: "Check out the personalized JBL product I just designed.",
    BZ_SHIPPING_CEP_ERROR: "address.postalCode.invalid",
    IN_STOCK: "In stock. Estimated delivery time 2-4 business days",
    QTY_IN_STOCK: "In stock. Estimated delivery time 2-4 business days",
    PREORDER: "Pre-order today.",
    QTY_PREORDER: "Pre-Order {0} item(s).",
    REMAIN_PREORDER: "The remaining items are available for pre-order.",
    BACKORDER: "Back Order.",
    QTY_BACKORDER: "Back order {0} item(s)",
    REMAIN_BACKORDER: "The remaining items are available on back order.",
    NOT_AVAILABLE: "This item is currently not available.",
    REMAIN_NOT_AVAILABLE:
      "The remaining items are currently not available. Please adjust the quantity.",
  };
  app.urls = {
    appResources: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Resources-Load",
    pageInclude: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Page-Include",
    continueUrl:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/Customer-ReGenerateEmail/C899087378",
    staticPath:
      "/on/demandware.static/Sites-JB-CA-Site/-/en_CA/v1776617828732/",
    addGiftCert:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/GiftCert-Purchase",
    minicartGC:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/GiftCert-ShowMiniCart",
    addProduct: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Cart-AddProduct",
    addCustomProduct:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Cart-AddCustomProduct",
    minicart: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Cart-MiniAddProduct",
    cartShow: "/en_CA/cart",
    giftRegAdd:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/Address-GetAddressDetails?addressID=",
    paymentsList:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/PaymentInstruments-List",
    addressesList: "https://ca.jbl.com/en_CA/addressbook",
    wishlistAddress:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/Wishlist-SetShippingAddress",
    deleteAddress: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Address-Delete",
    getProductUrl: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-Show",
    getBonusProducts:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-GetBonusProducts",
    addBonusProduct:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Cart-AddBonusProduct",
    getSetItem:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-GetSetItem",
    productDetail: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-Detail",
    getAvailability:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-GetAvailability",
    removeImg:
      "/on/demandware.static/Sites-JB-CA-Site/-/default/dwbddaf97c/images/interface/icon_remove.gif",
    searchsuggest:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Search-GetSuggestions",
    productNav:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-Productnav",
    summaryRefreshURL:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/COBilling-UpdateSummary",
    billingSelectCC:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COBilling-SelectCreditCard",
    updateAddressDetails:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COShipping-UpdateAddressDetails",
    updateAddressDetailsBilling:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COBilling-UpdateAddressDetails",
    shippingMethodsJSON:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COShipping-GetApplicableShippingMethodsJSON",
    shippingMethodsList:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COShipping-UpdateShippingMethodList",
    selectShippingMethodsList:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COShipping-SelectShippingMethod",
    resetPaymentForms:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/COBilling-ResetPaymentForms",
    compareShow: "/en_CA/compare",
    compareAdd:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Compare-AddProduct",
    compareRemove:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Compare-RemoveProduct",
    compareEmptyImage:
      "/on/demandware.static/Sites-JB-CA-Site/-/default/dw22bb6c1f/images/comparewidgetempty.png",
    giftCardCheckBalance:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/COBilling-GetGiftCertificateBalance",
    addCoupon:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/Cart-AddCoupon",
    powerReviewsFullJs:
      "/on/demandware.static/-/Sites-siteCatalog_JB_CA/en_CA/v1776617828732/pwr/engine/js/full.js",
    powerReviewsZip:
      "/on/demandware.static/-/Sites-siteCatalog_JB_CA/en_CA/v1776617828732",
    storeLocatorPage:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-Find",
    storesInventory:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-Inventory",
    storesLookup:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-Lookup",
    setPreferredStore:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-SetPreferredStore",
    getPreferredStore:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-GetPreferredStore",
    setZipCode:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-SetZipCode",
    getZipCode:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/StoreInventory-GetZipCode",
    billing: "/en_CA/billing",
    currencyConverter:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Currency-SetSessionCurrency",
    productSupportGetDropDown:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Features-RenderDropDown",
    registeredProducts:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-Start",
    registeredProductDelete:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-Delete",
    findProductStores:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/WTB-StoreLocatorStart",
    buyOnline:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/WTB-BuyOnlineStart",
    dynamicProductLoad:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/ExternalContent-ProductdetailShow",
    registeredProductStart:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-Start",
    makeDropdown:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/FitGuideServices-getVehicleMakes",
    modelDropdown:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/FitGuideServices-getVehicleModels",
    yearDropdown:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/FitGuideServices-getVehicleYearDown",
    bodyTypeDropdown:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/FitGuideServices-getVehicleBodyTypesDown",
    trimsDropdown:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/FitGuideServices-getVehicleTrims",
    vehicleData: "https://ca.jbl.com/en_CA/carfitguidelanding",
    vehiclecategoryData:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/FitGuideServices-getCategoryVehicleInformation",
    cookieHint:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Page-Include?cid=cookie_hint",
    accountShow: "https://ca.jbl.com/en_CA/account",
    holiday:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/Newsletter-holidayCalender",
    getpdpcontentforha:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-IncludeContent",
    categorySearch: "/en_CA/search",
    estShippingMethod:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/ShippingEstimate-GetShipEstimate",
    estFaqData:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-FaqInclude",
    createCustomFaqData:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-CreateCustomFAQ",
    homepageModuleCall:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/HomePageModule12-RenderData",
    omsFindOrderObject:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findorder",
    omsFindOrderMultipleObject:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findordermultiple",
    omsUpdateOrder:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updateorder",
    omsUpdateMultiOrder:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updateordermulti",
    omsUpdateShipping:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updateshipping",
    omsUpdateMultiShipping:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updatemultishipping",
    omsGenerateWayBillNumber:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Generatewaybill",
    omsLogoutUrl:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Logout",
    delhiveryPinCheckUrl:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/FCDelhiveryshipment-CheckDelivery",
    validRegistrationCheck:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-CheckSerialNumber",
    getCustomStoreList:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-GetCustomStores",
    retrieveShippingMethods:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/FluidCheckout-SerializeShippingMethods",
    assignShippingMethod:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/FluidCheckout-AssignShippingMethodToBasket",
    serializeOrderSummary:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/FluidCheckout-SerializeOrderSummary",
    samsungPayUrl:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/SamsungPay-Submit",
    createRegisteredProduct:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-RegisterProduct",
    registeredProductsStart:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-Start",
    getProductInventoryPrice:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-GetInventoryPrice",
    compareProducts:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Product-Compare",
    getProductDetails:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/GTM-GetProductDetails",
    getVariantProductDetails:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/GTM-GetVariantProductDetails",
    setDevice: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Home-SetDevice",
    getMienvioCityAddress:
      "https://ca.jbl.com/on/demandware.store/Sites-JB-CA-Site/en_CA/MIENVIO-GetCityField",
    loadPDPFeatures:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/PEXT-LoadPDPFeatures",
    loadHPSlots: "/on/demandware.store/Sites-JB-CA-Site/en_CA/PEXT-LoadHPSlots",
    GTMLazyLoad: "/on/demandware.store/Sites-JB-CA-Site/en_CA/GTM-GTMLazyLoad",
    NotifyInstock:
      "/on/demandware.store/Sites-JB-CA-Site/en_CA/NotifyInstock-Start",
  };
  app.clientcache = {
    LISTING_INFINITE_SCROLL: true,
    LISTING_REFINE_SORT: true,
    LISTING_SEARCHSUGGEST_LEGACY: true,
  };
  app.user = { zip: null, storeId: null };
  app.enabledStorePickup = false;
  app.cookieHint = { COOKIE_HINT: false };
  app.preferences = {
    isAREnabled: null,
    isAROrderTrackingEnabled: null,
    getARClientID: null,
    getARClientEnvironment: null,
    getARTrackingLink: "https://z.vertebrae-axis.com/scripts/axis.js",
    getAROrderTrackingLink:
      "https://z.vertebrae-axis.com/scripts/transaction.js",
    getAREnvironment: "qa",
    pdpPriceReplaceRegexp: null,
    currentLocale: "en_CA",
    mercadopagoPublicKey: null,
    mercadopagoEnabled: null,
    intcomexGetPlacesEnabled: false,
    mienvioShippingEnabled: false,
    getCityFromIntcomexRatherCO: false,
    monthlyInstallmentEnabled: null,
    pdpDiferFeaturesEnabled: true,
    personalizeRedesign: false,
    customRecipeLength: 4,
    getReCaptchaSiteKey: "6LcwLPcUAAAAAGoWSsDP9xuTIumjTsizM88Fez3C",
    upsAddressValidationEnable: false,
    thirdPartyScriptsTreatment: false,
    bvEnabled: true,
    productPurchaseLimitEnabled: true,
    isProp65DesclaimerEnabled: false,
    chatBot_whatapp_link: null,
    isShowAltThumbnail: null,
    pagaloEnabled: false,
    pagalomerchantID: "visanetgt_pagalo",
    neuraflashEnabled: false,
    salesForceChatEnabled: false,
    replaceSpecialCharFromAddress: null,
    isSamsungPayEnabled: null,
    CEPUrlForBrazil: null,
    isSpreedlyPaymentEnabled: false,
    spreedlyEnvironmentKey: null,
    spreedlyAccessToken: null,
  };
  app.coValues = { neuraflashLightningUrl: "" };
  app.chatSetting = {};
})((window.app = window.app || {}));
