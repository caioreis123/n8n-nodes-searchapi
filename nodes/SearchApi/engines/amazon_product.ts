import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, currencyOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['amazon_product'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Amazon Product',
  value: 'amazon_product',
};

const properties: INodeProperties[] = [
  {
    displayName: 'ASIN',
    name: 'asin',
    type: 'string',
    required: true,
    default: '',
    description: 'Enter the Amazon Standard Identification Number for the product',
    displayOptions,
    routing: {
      request: {
        qs: {
          asin: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Marketplace',
    name: 'marketplace',
    type: 'collection',
    placeholder: 'Add Marketplace',
    default: {},
    options: [
      {
        displayName: 'Amazon Domain',
        name: 'amazon_domain',
        type: 'options',
        options: [
          { name: 'Amazon Australia', value: 'amazon.com.au' },
          { name: 'Amazon Belgium', value: 'amazon.com.be' },
          { name: 'Amazon Brazil', value: 'amazon.com.br' },
          { name: 'Amazon Canada', value: 'amazon.ca' },
          { name: 'Amazon Egypt', value: 'amazon.eg' },
          { name: 'Amazon France', value: 'amazon.fr' },
          { name: 'Amazon Germany', value: 'amazon.de' },
          { name: 'Amazon India', value: 'amazon.in' },
          { name: 'Amazon Ireland', value: 'amazon.ie' },
          { name: 'Amazon Italy', value: 'amazon.it' },
          { name: 'Amazon Japan', value: 'amazon.co.jp' },
          { name: 'Amazon Mexico', value: 'amazon.com.mx' },
          { name: 'Amazon Netherlands', value: 'amazon.nl' },
          { name: 'Amazon Poland', value: 'amazon.pl' },
          { name: 'Amazon Saudi Arabia', value: 'amazon.sa' },
          { name: 'Amazon Singapore', value: 'amazon.sg' },
          { name: 'Amazon South Africa', value: 'amazon.co.za' },
          { name: 'Amazon Spain', value: 'amazon.es' },
          { name: 'Amazon Sweden', value: 'amazon.se' },
          { name: 'Amazon Turkey', value: 'amazon.com.tr' },
          { name: 'Amazon UAE', value: 'amazon.ae' },
          { name: 'Amazon UK', value: 'amazon.co.uk' },
          { name: 'Amazon US', value: 'amazon.com' },
        ],
        default: 'amazon.com',
        description: 'Choose the Amazon marketplace domain to search',
        routing: {
          request: {
            qs: {
              amazon_domain: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Localization',
    name: 'localization',
    type: 'collection',
    placeholder: 'Add Localization',
    default: {},
    options: [
      {
        displayName: 'Language',
        name: 'language',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Arabic (Egypt)', value: 'ar_EG' },
          { name: 'Arabic (Saudi Arabia)', value: 'ar_SA' },
          { name: 'Arabic (United Arab Emirates)', value: 'ar_AE' },
          { name: 'Chinese (China)', value: 'zh_CN' },
          { name: 'Dutch (Belgium)', value: 'nl_BE' },
          { name: 'Dutch (Netherlands)', value: 'nl_NL' },
          { name: 'English (United Arab Emirates)', value: 'en_AE' },
          { name: 'English (United Kingdom)', value: 'en_GB' },
          { name: 'French (Belgium)', value: 'fr_BE' },
          { name: 'French (France)', value: 'fr_FR' },
          { name: 'German (Germany)', value: 'de_DE' },
          { name: 'Italian (Italy)', value: 'it_IT' },
          { name: 'Japanese (Japan)', value: 'ja_JP' },
          { name: 'Polish (Poland)', value: 'pl_PL' },
          { name: 'Portuguese (Brazil)', value: 'pt_BR' },
          { name: 'Spanish (Mexico)', value: 'es_MX' },
          { name: 'Spanish (Spain)', value: 'es_ES' },
          { name: 'Spanish (United States)', value: 'es_US' },
          { name: 'Swedish (Sweden)', value: 'se_SE' },
          { name: 'Turkish (Turkey)', value: 'tr_TR' },
        ],
        default: '',
        description: 'Choose the language for the product results',
        routing: {
          request: {
            qs: {
              language: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Pricing',
    name: 'pricing',
    type: 'collection',
    placeholder: 'Add Pricing',
    default: {},
    options: [
      {
        displayName: 'Currency',
        name: 'currency',
        type: 'options',
        options: currencyOptions([
          'AED', 'AMD', 'ARS', 'AUD', 'AWG', 'AZN', 'BBD', 'BGN', 'BHD', 'BMD', 'BND', 'BOB', 'BRL',
          'BSD', 'BZD', 'CAD', 'CHF', 'CLP', 'CNY', 'COP', 'CRC', 'CZK', 'DKK', 'DOP', 'EGP', 'EUR',
          'GBP', 'GEL', 'GHS', 'GTQ', 'GYD', 'HKD', 'HNL', 'HUF', 'IDR', 'ILS', 'INR', 'JMD', 'JOD',
          'JPY', 'KES', 'KHR', 'KRW', 'KWD', 'KYD', 'KZT', 'LBP', 'LKR', 'MAD', 'MNT', 'MOP', 'MUR',
          'MVR', 'MXN', 'MYR', 'NAD', 'NGN', 'NIO', 'NOK', 'NZD', 'OMR', 'PAB', 'PEN', 'PHP', 'PKR',
          'PLN', 'PYG', 'QAR', 'RON', 'RUB', 'SAR', 'SEK', 'SGD', 'THB', 'TRY', 'TTD', 'TWD', 'TZS',
          'USD', 'UYU', 'UZS', 'VND', 'XAF', 'XCD', 'XOF', 'XPF', 'ZAR',
        ]),
        default: 'USD',
        description: 'Choose the currency Amazon displays prices in where supported',
        routing: {
          request: {
            qs: {
              currency: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Delivery Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Delivery Location',
    default: {},
    options: [
      {
        displayName: 'Delivery Area',
        name: 'delivery_area',
        type: 'string',
        default: '',
        placeholder: 'business_bay',
        description: 'Enter an optional area or district for a city-based delivery location',
        routing: {
          request: {
            qs: {
              delivery_area: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Delivery City',
        name: 'delivery_city',
        type: 'string',
        default: '',
        placeholder: 'abu_dhabi',
        description: 'Enter the delivery city in snake_case for city-based marketplaces',
        routing: {
          request: {
            qs: {
              delivery_city: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Delivery Country',
        name: 'delivery_country',
        type: 'options',
        options: countryOptions([
          '', 'dz', 'ao', 'bh', 'bw', 'cm', 'eg', 'gh', 'il', 'jo', 'ke', 'kw', 'kg', 'mu', 'yt',
          'ma', 'na', 'ng', 'om', 'ps', 'qa', 're', 'sa', 'sn', 'za', 'tz', 'tn', 'ug', 'ae', 'zw',
          'ar', 'aw', 'bb', 'bz', 'bm', 'bo', 'br', 'ca', 'ky', 'cl', 'co', 'cr', 'do', 'ec', 'sv',
          'gf', 'gp', 'gt', 'hn', 'jm', 'mq', 'mx', 'pa', 'py', 'pe', 'kn', 'mf', 'tt', 'uy', 've',
          'au', 'bd', 'kh', 'cn', 'fj', 'hk', 'in', 'id', 'jp', 'kz', 'mo', 'my', 'mh', 'fm', 'nc',
          'nz', 'pk', 'pw', 'ph', 'sg', 'kr', 'lk', 'tw', 'th', 'vn', 'al', 'ad', 'am', 'at', 'by',
          'be', 'ba', 'bg', 'hr', 'cy', 'cz', 'dk', 'ee', 'fo', 'fi', 'fr', 'ge', 'de', 'gi', 'gr',
          'hu', 'is', 'ie', 'it', 'lv', 'li', 'lt', 'lu', 'mt', 'md', 'mc', 'me', 'nl', 'mk', 'no',
          'pl', 'pt', 'ro', 'ru', 'sm', 'rs', 'sk', 'si', 'es', 'se', 'ch', 'tr', 'ua', 'gb', 'us',
          'va',
        ]),
        default: '',
        description: 'Enter the delivery country code used to determine pricing and availability',
        routing: {
          request: {
            qs: {
              delivery_country: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Postal Code',
        name: 'postal_code',
        type: 'string',
        default: '',
        placeholder: '10001',
        description: 'Enter the postal or ZIP code for the delivery address where supported',
        routing: {
          request: {
            qs: {
              postal_code: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'All Similar Products',
        name: 'all_similar_products',
        type: 'options',
        options: [
          { name: 'False', value: 'false' },
          { name: 'True', value: 'true' },
        ],
        default: 'false',
        description: 'Whether to include every product in the similar-products carousel; enabling this may increase response time',
        routing: {
          request: {
            qs: {
              all_similar_products: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Variant Prices',
        name: 'variant_prices',
        type: 'options',
        options: [
          { name: 'False', value: 'false' },
          { name: 'True', value: 'true' },
        ],
        default: 'false',
        description: 'Whether to include the price of each product variant; enabling this may increase response time',
        routing: {
          request: {
            qs: {
              variant_prices: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Zero Data Retention',
    name: 'zero_data_retention',
    type: 'collection',
    placeholder: 'Add Zero Data Retention',
    default: {},
    options: [
      {
        displayName: 'Zero Retention',
        name: 'zero_retention',
        type: 'boolean',
        default: false,
        description: 'Whether to disable all logging and persistent storage. No request parameters, HTML, or JSON responses are stored or logged. Suitable for high-compliance use cases. Debugging and support may be limited while enabled.',
        routing: {
          request: {
            qs: {
              zero_retention: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
];

export const amazon_product = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/amazon-product',
};
