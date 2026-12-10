import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, currencyOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['aliexpress_search'],
  },
};

const resource: INodePropertyOptions = {
  name: 'AliExpress Search',
  value: 'aliexpress_search',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'wireless headphones',
    description: 'Search terms, with at least one character other than a hyphen',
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
    displayName: 'Localization',
    name: 'localization',
    type: 'collection',
    placeholder: 'Add Localization',
    default: {},
    options: [
      {
        displayName: 'Currency',
        name: 'currency',
        type: 'options',
        options: currencyOptions([
          'AED', 'AMD', 'ARS', 'AUD', 'AZN', 'BDT', 'BGN', 'BHD', 'BOB', 'BRL', 'BYN', 'CAD', 'CHF',
          'CLP', 'CNY', 'COP', 'CRC', 'CZK', 'DKK', 'DOP', 'DZD', 'EGP', 'EUR', 'FJD', 'GBP', 'GEL',
          'GTQ', 'HKD', 'HNL', 'HUF', 'IDR', 'ILS', 'INR', 'ISK', 'JOD', 'JPY', 'KES', 'KGS', 'KHR',
          'KRW', 'KWD', 'KZT', 'LAK', 'LKR', 'MAD', 'MDL', 'MMK', 'MNT', 'MUR', 'MXN', 'MYR', 'NAD',
          'NGN', 'NIO', 'NOK', 'NPR', 'NZD', 'OMR', 'PAB', 'PEN', 'PHP', 'PKR', 'PLN', 'QAR', 'RON',
          'RSD', 'RUB', 'SAR', 'SEK', 'SGD', 'THB', 'TND', 'TRY', 'TWD', 'UAH', 'USD', 'UYU', 'UZS',
          'VND', 'XAF', 'XOF', 'XPF', 'ZAR',
        ]),
        default: 'USD',
        description: 'Set the currency used to display product prices',
        routing: {
          request: {
            qs: {
              currency: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Delivery Country',
        name: 'delivery_country',
        type: 'options',
        options: countryOptions([
          'AD', 'AE', 'AF', 'AG', 'AI', 'AL', 'AM', 'AO', 'AQ', 'AR', 'AS', 'AT', 'AU', 'AW', 'AZ',
          'BA', 'BB', 'BD', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ', 'BM', 'BN', 'BO', 'BR', 'BS', 'BT',
          'BV', 'BW', 'BZ', 'CA', 'CC', 'CD', 'CF', 'CG', 'CH', 'CI', 'CK', 'CL', 'CM', 'CO', 'CR',
          'CV', 'CX', 'CY', 'CZ', 'DE', 'DJ', 'DK', 'DM', 'DO', 'DZ', 'EC', 'EE', 'EG', 'EH', 'ER',
          'ES', 'ET', 'FI', 'FJ', 'FK', 'FM', 'FO', 'FR', 'GA', 'GB', 'GD', 'GE', 'GF', 'GG', 'GH',
          'GI', 'GL', 'GM', 'GN', 'GP', 'GQ', 'GR', 'GS', 'GT', 'GU', 'GW', 'GY', 'HK', 'HM', 'HN',
          'HR', 'HT', 'HU', 'ID', 'IE', 'IL', 'IM', 'IN', 'IO', 'IQ', 'IS', 'IT', 'JE', 'JM', 'JO',
          'JP', 'KE', 'KG', 'KH', 'KI', 'KM', 'KN', 'KR', 'KW', 'KY', 'KZ', 'LA', 'LB', 'LC', 'LI',
          'LK', 'LR', 'LS', 'LT', 'LU', 'LV', 'LY', 'MA', 'MC', 'MD', 'ME', 'MG', 'MH', 'MK', 'ML',
          'MM', 'MN', 'MO', 'MP', 'MQ', 'MR', 'MS', 'MT', 'MU', 'MV', 'MW', 'MX', 'MY', 'MZ', 'NA',
          'NC', 'NE', 'NF', 'NG', 'NI', 'NL', 'NO', 'NP', 'NR', 'NU', 'NZ', 'OM', 'PA', 'PE', 'PF',
          'PG', 'PH', 'PK', 'PL', 'PM', 'PN', 'PR', 'PS', 'PT', 'PW', 'PY', 'QA', 'RE', 'RO', 'RS',
          'RW', 'SA', 'SB', 'SC', 'SE', 'SG', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', 'SN', 'SO', 'SR',
          'ST', 'SV', 'SZ', 'TC', 'TD', 'TF', 'TG', 'TH', 'TJ', 'TK', 'TL', 'TM', 'TN', 'TO', 'TR',
          'TT', 'TV', 'TW', 'TZ', 'UA', 'UG', 'UM', 'US', 'UY', 'UZ', 'VA', 'VC', 'VE', 'VG', 'VI',
          'VN', 'VU', 'WF', 'WS', 'YE', 'YT', 'ZA', 'ZM', 'ZW',
        ]),
        default: 'US',
        description: 'Set the country products ship to; this also sets the currency and language unless those are specified separately',
        routing: {
          request: {
            qs: {
              delivery_country: '={{$value}}',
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
          { name: 'Arabic (Morocco)', value: 'ar_MA' },
          { name: 'Dutch (Netherlands)', value: 'nl_NL' },
          { name: 'English (United States)', value: 'en_US' },
          { name: 'French (France)', value: 'fr_FR' },
          { name: 'German (Germany)', value: 'de_DE' },
          { name: 'Hebrew (Israel)', value: 'he_IL' },
          { name: 'Indonesian (Indonesia)', value: 'id_ID' },
          { name: 'Italian (Italy)', value: 'it_IT' },
          { name: 'Japanese (Japan)', value: 'ja_JP' },
          { name: 'Korean (South Korea)', value: 'ko_KR' },
          { name: 'Polish (Poland)', value: 'pl_PL' },
          { name: 'Portuguese (Brazil)', value: 'pt_BR' },
          { name: 'Spanish (Spain)', value: 'es_ES' },
          { name: 'Thai (Thailand)', value: 'th_TH' },
          { name: 'Turkish (Turkey)', value: 'tr_TR' },
          { name: 'Ukrainian (Ukraine)', value: 'uk_UA' },
        ],
        default: '',
        description: 'Set the language used for product titles, badges, and filters',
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
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'AliExpress Choice',
        name: 'is_choice',
        type: 'boolean',
        default: false,
        description: 'Whether to request AliExpress Choice products; results may include some non-Choice products',
        routing: {
          request: {
            qs: {
              is_choice: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Attribute IDs',
        name: 'attribute_ids',
        type: 'string',
        default: '',
        placeholder: '3079-4148343,3203-4163876',
        description: 'Filter by comma-separated attribute values from the attribute filters, up to 20 values',
        routing: {
          request: {
            qs: {
              attribute_ids: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Free Shipping',
        name: 'is_free_shipping',
        type: 'boolean',
        default: false,
        description: 'Whether to return only products with free shipping',
        routing: {
          request: {
            qs: {
              is_free_shipping: '={{$value}}',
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
          maxValue: 1000000,
        },
        default: 0,
        description: 'Set the highest product price in the results currency; it must be at least the minimum price',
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
          maxValue: 1000000,
        },
        default: 0,
        description: 'Set the lowest product price in the results currency',
        routing: {
          request: {
            qs: {
              price_min: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Sort By',
        name: 'sort_by',
        type: 'options',
        options: [
          { name: 'Best Match', value: 'best_match' },
          { name: 'Best Seller', value: 'best_seller' },
          { name: 'Price: High to Low', value: 'price_high_to_low' },
          { name: 'Price: Low to High', value: 'price_low_to_high' },
        ],
        default: 'best_match',
        description: 'Choose how to order the products',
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
    displayName: 'Geographic Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Geographic Location',
    default: {},
    options: [
      {
        displayName: 'Ships From',
        name: 'ships_from',
        type: 'string',
        default: '',
        placeholder: 'US',
        description: 'Filter products by the country they ship from',
        routing: {
          request: {
            qs: {
              ships_from: '={{$value}}',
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
          maxValue: 60,
          numberPrecision: 0,
        },
        default: 1,
        description: 'Choose the results page to return; AliExpress shows up to 60 pages',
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

export const aliexpress_search = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/aliexpress-search',
};
