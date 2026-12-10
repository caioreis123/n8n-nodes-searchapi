import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['ebay_search'],
  },
};

const resource: INodePropertyOptions = {
  name: 'eBay Search',
  value: 'ebay_search',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'vintage camera',
    description: 'Search query; provide this, a category ID, or a seller ID',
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
    displayName: 'Category ID',
    name: 'category_id',
    type: 'number',
    typeOptions: {
      numberPrecision: 0,
    },
    default: 0,
    description: 'Search within this category; provide this, a search query, or a seller ID',
    displayOptions,
    routing: {
      request: {
        qs: {
          category_id: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Seller IDs',
    name: 'seller',
    type: 'string',
    default: '',
    description: 'Comma-separated eBay seller IDs whose items to return; provide this, a search query, or a category ID',
    displayOptions,
    routing: {
      request: {
        qs: {
          seller: '={{$value}}',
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
        displayName: 'Advanced Filters',
        name: 'advanced_filters',
        type: 'string',
        default: '',
        description: 'Provide comma-separated advanced filters in key=value format',
        routing: {
          request: {
            qs: {
              advanced_filters: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Buying Format',
        name: 'buying_format',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Auction', value: 'auction' },
          { name: 'Best Offer', value: 'best_offer' },
          { name: 'Buy It Now', value: 'buy_it_now' },
        ],
        default: '',
        description: 'Choose a buying format to filter results',
        routing: {
          request: {
            qs: {
              buying_format: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Condition',
        name: 'condition',
        type: 'string',
        default: '',
        description: 'Provide a comma-separated list of item conditions',
        routing: {
          request: {
            qs: {
              condition: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Exclude Seller IDs',
        name: 'exclude_seller',
        type: 'string',
        default: '',
        description: 'Comma-separated eBay seller IDs whose items to leave out; cannot be combined with seller',
        routing: {
          request: {
            qs: {
              exclude_seller: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Filters',
        name: 'filters',
        type: 'string',
        default: '',
        description: 'Provide a comma-separated list of filters to apply',
        routing: {
          request: {
            qs: {
              filters: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Include Related Results',
        name: 'include_related_results',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'No', value: 'false' },
          { name: 'Yes', value: 'true' },
        ],
        default: '',
        description: 'Whether to include results matching fewer words under a separate related results key',
        routing: {
          request: {
            qs: {
              include_related_results: '={{$value}}',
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
        description: 'Set the maximum price filter; it must be greater than or equal to the minimum price',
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
        description: 'Set the minimum price filter',
        routing: {
          request: {
            qs: {
              price_min: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Product Origin Country',
        name: 'product_origin_country',
        type: 'options',
        options: countryOptions([
          '', 'US', 'CA', 'GB', 'AF', 'AL', 'DZ', 'AS', 'AD', 'AO', 'AI', 'AG', 'AR', 'AM', 'AW',
          'AU', 'AT', 'AZ', 'BS', 'BH', 'BD', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BM', 'BT', 'BO', 'BA',
          'BW', 'BR', 'VG', 'BN', 'BG', 'BF', 'BI', 'KH', 'CM', 'CV', 'KY', 'CF', 'TD', 'CL', 'CN',
          'CO', 'KM', 'CD', 'CG', 'CK', 'CR', 'CI', 'HR', 'CY', 'CZ', 'DK', 'DJ', 'DM', 'DO', 'EC',
          'EG', 'SV', 'GQ', 'ER', 'EE', 'ET', 'FK', 'FJ', 'FI', 'FR', 'GF', 'PF', 'GA', 'GM', 'GE',
          'DE', 'GH', 'GI', 'GR', 'GL', 'GD', 'GP', 'GU', 'GT', 'GG', 'GN', 'GW', 'GY', 'HT', 'HN',
          'HK', 'HU', 'IS', 'IN', 'ID', 'IR', 'IQ', 'IE', 'IL', 'IT', 'JM', 'JP', 'JE', 'JO', 'KZ',
          'KE', 'KI', 'KR', 'KW', 'KG', 'LA', 'LV', 'LB', 'LI', 'LT', 'LU', 'MO', 'MK', 'MG', 'MW',
          'MY', 'MV', 'ML', 'MT', 'MH', 'MQ', 'MR', 'MU', 'YT', 'MX', 'MD', 'MC', 'MN', 'MS', 'MA',
          'MZ', 'MM', 'NA', 'NR', 'NP', 'NL', 'NC', 'NZ', 'NI', 'NE', 'NG', 'NU', 'NO', 'OM', 'PK',
          'PW', 'PA', 'PG', 'PY', 'PE', 'PH', 'PL', 'PT', 'PR', 'QA', 'RO', 'RU', 'RW', 'SH', 'KN',
          'LC', 'PM', 'VC', 'SM', 'SA', 'SN', 'SC', 'SL', 'SG', 'SK', 'SI', 'SB', 'SO', 'ZA', 'ES',
          'LK', 'SR', 'SZ', 'SE', 'CH', 'TW', 'TJ', 'TZ', 'TH', 'TG', 'TO', 'TT', 'TN', 'TR', 'TM',
          'TC', 'TV', 'UG', 'UA', 'AE', 'UY', 'UZ', 'VU', 'VA', 'VE', 'VN', 'VI', 'WF', 'EH', 'WS',
          'YE', 'FM', 'RE', 'ME', 'RS',
        ]),
        default: '',
        description: 'Filter by product origin country using its ISO 3166-1 alpha-2 code',
        routing: {
          request: {
            qs: {
              product_origin_country: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Results Layout',
        name: 'layout',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Grid', value: 'grid' },
          { name: 'List', value: 'list' },
        ],
        default: '',
        description: 'Choose how results are laid out',
        routing: {
          request: {
            qs: {
              layout: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Sort By',
        name: 'sort_by',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Best Match', value: 'best_match' },
          { name: 'Condition: New First', value: 'condition_new_first' },
          { name: 'Condition: Used First', value: 'condition_used_first' },
          { name: 'Distance: Nearest', value: 'distance_nearest' },
          { name: 'Ending Soonest', value: 'time_ending_soonest' },
          { name: 'Newly Listed', value: 'time_newly_listed' },
          { name: 'Price and Shipping: High to Low', value: 'price_shipping_high_to_low' },
          { name: 'Price and Shipping: Low to High', value: 'price_shipping_low_to_high' },
          { name: 'Price: High to Low', value: 'price_high_to_low' },
          { name: 'Price: Low to High', value: 'price_low_to_high' },
        ],
        default: '',
        description: 'Choose how to sort the results',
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
        displayName: 'Country',
        name: 'country',
        type: 'options',
        options: countryOptions([
          '', 'US', 'CA', 'GB', 'AF', 'AL', 'DZ', 'AS', 'AD', 'AO', 'AI', 'AG', 'AR', 'AM', 'AW',
          'AU', 'AT', 'AZ', 'BS', 'BH', 'BD', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BM', 'BT', 'BO', 'BA',
          'BW', 'BR', 'VG', 'BN', 'BG', 'BF', 'BI', 'KH', 'CM', 'CV', 'KY', 'CF', 'TD', 'CL', 'CN',
          'CO', 'KM', 'CD', 'CG', 'CK', 'CR', 'CI', 'HR', 'CY', 'CZ', 'DK', 'DJ', 'DM', 'DO', 'EC',
          'EG', 'SV', 'GQ', 'ER', 'EE', 'ET', 'FK', 'FJ', 'FI', 'FR', 'GF', 'PF', 'GA', 'GM', 'GE',
          'DE', 'GH', 'GI', 'GR', 'GL', 'GD', 'GP', 'GU', 'GT', 'GG', 'GN', 'GW', 'GY', 'HT', 'HN',
          'HK', 'HU', 'IS', 'IN', 'ID', 'IR', 'IQ', 'IE', 'IL', 'IT', 'JM', 'JP', 'JE', 'JO', 'KZ',
          'KE', 'KI', 'KR', 'KW', 'KG', 'LA', 'LV', 'LB', 'LI', 'LT', 'LU', 'MO', 'MK', 'MG', 'MW',
          'MY', 'MV', 'ML', 'MT', 'MH', 'MQ', 'MR', 'MU', 'YT', 'MX', 'MD', 'MC', 'MN', 'MS', 'MA',
          'MZ', 'MM', 'NA', 'NR', 'NP', 'NL', 'NC', 'NZ', 'NI', 'NE', 'NG', 'NU', 'NO', 'OM', 'PK',
          'PW', 'PA', 'PG', 'PY', 'PE', 'PH', 'PL', 'PT', 'PR', 'QA', 'RO', 'RU', 'RW', 'SH', 'KN',
          'LC', 'PM', 'VC', 'SM', 'SA', 'SN', 'SC', 'SL', 'SG', 'SK', 'SI', 'SB', 'SO', 'ZA', 'ES',
          'LK', 'SR', 'SZ', 'SE', 'CH', 'TW', 'TJ', 'TZ', 'TH', 'TG', 'TO', 'TT', 'TN', 'TR', 'TM',
          'TC', 'TV', 'UG', 'UA', 'AE', 'UY', 'UZ', 'VU', 'VA', 'VE', 'VN', 'VI', 'WF', 'EH', 'WS',
          'YE', 'FM', 'RE', 'ME', 'RS',
        ]),
        default: '',
        description: 'Set the country using its ISO 3166-1 alpha-2 code',
        routing: {
          request: {
            qs: {
              country: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Delivery Country',
        name: 'delivery_country',
        type: 'options',
        options: countryOptions([
          '', 'US', 'CA', 'GB', 'AF', 'AL', 'DZ', 'AS', 'AD', 'AO', 'AI', 'AG', 'AR', 'AM', 'AW',
          'AU', 'AT', 'AZ', 'BS', 'BH', 'BD', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BM', 'BT', 'BO', 'BA',
          'BW', 'BR', 'VG', 'BN', 'BG', 'BF', 'BI', 'KH', 'CM', 'CV', 'KY', 'CF', 'TD', 'CL', 'CN',
          'CO', 'KM', 'CD', 'CG', 'CK', 'CR', 'CI', 'HR', 'CY', 'CZ', 'DK', 'DJ', 'DM', 'DO', 'EC',
          'EG', 'SV', 'GQ', 'ER', 'EE', 'ET', 'FK', 'FJ', 'FI', 'FR', 'GF', 'PF', 'GA', 'GM', 'GE',
          'DE', 'GH', 'GI', 'GR', 'GL', 'GD', 'GP', 'GU', 'GT', 'GG', 'GN', 'GW', 'GY', 'HT', 'HN',
          'HK', 'HU', 'IS', 'IN', 'ID', 'IR', 'IQ', 'IE', 'IL', 'IT', 'JM', 'JP', 'JE', 'JO', 'KZ',
          'KE', 'KI', 'KR', 'KW', 'KG', 'LA', 'LV', 'LB', 'LI', 'LT', 'LU', 'MO', 'MK', 'MG', 'MW',
          'MY', 'MV', 'ML', 'MT', 'MH', 'MQ', 'MR', 'MU', 'YT', 'MX', 'MD', 'MC', 'MN', 'MS', 'MA',
          'MZ', 'MM', 'NA', 'NR', 'NP', 'NL', 'NC', 'NZ', 'NI', 'NE', 'NG', 'NU', 'NO', 'OM', 'PK',
          'PW', 'PA', 'PG', 'PY', 'PE', 'PH', 'PL', 'PT', 'PR', 'QA', 'RO', 'RU', 'RW', 'SH', 'KN',
          'LC', 'PM', 'VC', 'SM', 'SA', 'SN', 'SC', 'SL', 'SG', 'SK', 'SI', 'SB', 'SO', 'ZA', 'ES',
          'LK', 'SR', 'SZ', 'SE', 'CH', 'TW', 'TJ', 'TZ', 'TH', 'TG', 'TO', 'TT', 'TN', 'TR', 'TM',
          'TC', 'TV', 'UG', 'UA', 'AE', 'UY', 'UZ', 'VU', 'VA', 'VE', 'VN', 'VI', 'WF', 'EH', 'WS',
          'YE', 'FM', 'RE', 'ME', 'RS',
        ]),
        default: '',
        description: 'Set the delivery country using its ISO 3166-1 alpha-2 code',
        routing: {
          request: {
            qs: {
              delivery_country: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'eBay Domain',
        name: 'ebay_domain',
        type: 'options',
        options: [
          { name: 'Belgium (Dutch) — benl.ebay.be', value: 'benl.ebay.be' },
          { name: 'Belgium (French) — befr.ebay.be', value: 'befr.ebay.be' },
          { name: 'Canada (French) — cafr.ebay.ca', value: 'cafr.ebay.ca' },
          { name: 'eBay.at', value: 'ebay.at' },
          { name: 'eBay.ca', value: 'ebay.ca' },
          { name: 'eBay.ch', value: 'ebay.ch' },
          { name: 'eBay.co.uk', value: 'ebay.co.uk' },
          { name: 'eBay.com', value: 'ebay.com' },
          { name: 'eBay.com.au', value: 'ebay.com.au' },
          { name: 'eBay.com.hk', value: 'ebay.com.hk' },
          { name: 'eBay.com.my', value: 'ebay.com.my' },
          { name: 'eBay.com.sg', value: 'ebay.com.sg' },
          { name: 'eBay.de', value: 'ebay.de' },
          { name: 'eBay.es', value: 'ebay.es' },
          { name: 'eBay.fr', value: 'ebay.fr' },
          { name: 'eBay.ie', value: 'ebay.ie' },
          { name: 'eBay.it', value: 'ebay.it' },
          { name: 'eBay.nl', value: 'ebay.nl' },
          { name: 'eBay.pl', value: 'ebay.pl' },
        ],
        default: 'ebay.com',
        description: 'Choose the eBay marketplace domain to search',
        routing: {
          request: {
            qs: {
              ebay_domain: '={{$value}}',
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
        displayName: 'Distance Radius',
        name: 'distance_radius',
        type: 'number',
        typeOptions: {
          minValue: 1,
        },
        default: 1,
        description: 'Set a search radius in miles from the postal code; requires a postal code',
        routing: {
          request: {
            qs: {
              distance_radius: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Postal Code',
        name: 'postal_code',
        type: 'string',
        default: '',
        description: 'Set a postal code for distance-based searches; supported only for certain delivery countries',
        routing: {
          request: {
            qs: {
              postal_code: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Preferred Location',
        name: 'preferred_location',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Domestic', value: 'domestic' },
          { name: 'Regional', value: 'regional' },
          { name: 'Worldwide', value: 'worldwide' },
        ],
        default: '',
        description: 'Choose the preferred seller location',
        routing: {
          request: {
            qs: {
              preferred_location: '={{$value}}',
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
        description: 'Choose the page number to retrieve, starting at 1',
        routing: {
          request: {
            qs: {
              page: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Results Per Page',
        name: 'num',
        type: 'options',
        options: [
          { name: '120', value: 120 },
          { name: '240', value: 240 },
          { name: '60', value: 60 },
          { name: 'Any', value: '' },
        ],
        default: '',
        description: 'Choose how many results to return per page',
        routing: {
          request: {
            qs: {
              num: '={{$value}}',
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

export const ebay_search = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/ebay-search',
};
