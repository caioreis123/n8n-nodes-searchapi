import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, currencyOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['amazon_search'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Amazon Search',
  value: 'amazon_search',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'wireless headphones',
    description: 'Search for Amazon products with a query; leave blank when using a seller ID',
    displayOptions,
    routing: {
      request: {
        qs: {
          q: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Seller ID',
    name: 'seller_id',
    type: 'string',
    default: '',
    description: 'Find products listed by an Amazon seller, using the marketplace domain associated with that seller ID',
    displayOptions,
    routing: {
      request: {
        qs: {
          seller_id: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'Category ID',
        name: 'category_id',
        type: 'string',
        default: '',
        placeholder: '172282',
        description: 'Limit results to an Amazon category using its browse node ID',
        routing: {
          request: {
            qs: {
              category_id: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Maximum Price',
        name: 'price_max',
        type: 'number',
        typeOptions: {
          minValue: 0,
        },
        default: 0,
        description: 'Set the maximum product price in the marketplace\'s own currency',
        routing: {
          request: {
            qs: {
              price_max: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Minimum Price',
        name: 'price_min',
        type: 'number',
        typeOptions: {
          minValue: 0,
        },
        default: 0,
        description: 'Set the minimum product price in the marketplace\'s own currency',
        routing: {
          request: {
            qs: {
              price_min: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Search Filters',
        name: 'rh',
        type: 'string',
        default: '',
        description: 'Apply Amazon search criteria such as brand or ratings using a filter value from Amazon search results or an Amazon URL',
        routing: {
          request: {
            qs: {
              rh: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Sort By',
        name: 'sort_by',
        type: 'options',
        options: [
          { name: 'Average Review', value: 'average_review' },
          { name: 'Bestsellers', value: 'bestsellers' },
          { name: 'Featured', value: 'featured' },
          { name: 'Newest Arrivals', value: 'newest_arrivals' },
          { name: 'Price: High to Low', value: 'price_high_to_low' },
          { name: 'Price: Low to High', value: 'price_low_to_high' },
        ],
        default: 'featured',
        description: 'Choose how Amazon search results are sorted',
        routing: {
          request: {
            qs: {
              sort_by: '={{$value}}',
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
          { name: 'Amazon United Kingdom', value: 'amazon.co.uk' },
          { name: 'Amazon United States', value: 'amazon.com' },
        ],
        default: 'amazon.com',
        description: 'Select the Amazon marketplace domain to search',
        routing: {
          request: {
            qs: {
              amazon_domain: '={{$value}}',
            },
          },
        },
      },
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
        description: 'Set the ISO 4217 currency code used to display Amazon prices where supported',
        routing: {
          request: {
            qs: {
              currency: '={{$value}}',
            },
          },
        },
      },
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
          { name: 'Swedish (Sweden, Legacy)', value: 'se_SE' },
          { name: 'Swedish (Sweden)', value: 'sv_SE' },
          { name: 'Turkish (Turkey)', value: 'tr_TR' },
        ],
        default: '',
        description: 'Choose the language for Amazon search results',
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
    displayName: 'Pagination',
    name: 'pagination',
    type: 'collection',
    placeholder: 'Add Pagination',
    default: {},
    options: [
      {
        displayName: 'Page Number',
        name: 'page',
        type: 'number',
        typeOptions: {
          minValue: 1,
          numberPrecision: 0,
        },
        default: 1,
        description: 'Choose which page of Amazon search results to return',
        routing: {
          request: {
            qs: {
              page: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
  },
  {
    displayName: 'Geographic Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Geographic Location',
    default: {},
    options: [
      {
        displayName: 'Delivery Area',
        name: 'delivery_area',
        type: 'string',
        default: '',
        placeholder: 'business_bay',
        description: 'Set an area or district for delivery calculations when supported; provide a delivery city as well',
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
        description: 'Set a city in snake_case for delivery calculations in city-based marketplaces',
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
        description: 'Set the country used to calculate delivery availability and details',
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
        description: 'Set a postal or ZIP code for delivery calculations in postal-code marketplaces',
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

export const amazon_search = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/amazon-search',
};
