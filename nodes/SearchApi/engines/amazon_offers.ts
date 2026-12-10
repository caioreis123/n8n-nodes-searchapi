import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['amazon_offers'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Amazon Offers',
  value: 'amazon_offers',
};

const properties: INodeProperties[] = [
  {
    displayName: 'ASIN',
    name: 'asin',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'B09V3KXJPB',
    description: 'Amazon Standard Identification Number for the product to look up',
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
          { name: 'Amazon.ae', value: 'amazon.ae' },
          { name: 'Amazon.ca', value: 'amazon.ca' },
          { name: 'Amazon.co.jp', value: 'amazon.co.jp' },
          { name: 'Amazon.co.uk', value: 'amazon.co.uk' },
          { name: 'Amazon.co.za', value: 'amazon.co.za' },
          { name: 'Amazon.com', value: 'amazon.com' },
          { name: 'Amazon.com.au', value: 'amazon.com.au' },
          { name: 'Amazon.com.be', value: 'amazon.com.be' },
          { name: 'Amazon.com.br', value: 'amazon.com.br' },
          { name: 'Amazon.com.mx', value: 'amazon.com.mx' },
          { name: 'Amazon.com.tr', value: 'amazon.com.tr' },
          { name: 'Amazon.de', value: 'amazon.de' },
          { name: 'Amazon.eg', value: 'amazon.eg' },
          { name: 'Amazon.es', value: 'amazon.es' },
          { name: 'Amazon.fr', value: 'amazon.fr' },
          { name: 'Amazon.ie', value: 'amazon.ie' },
          { name: 'Amazon.in', value: 'amazon.in' },
          { name: 'Amazon.it', value: 'amazon.it' },
          { name: 'Amazon.nl', value: 'amazon.nl' },
          { name: 'Amazon.pl', value: 'amazon.pl' },
          { name: 'Amazon.sa', value: 'amazon.sa' },
          { name: 'Amazon.se', value: 'amazon.se' },
          { name: 'Amazon.sg', value: 'amazon.sg' },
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
        description: 'Enter an optional area or district for the delivery address; use it together with a delivery city',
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
        description: 'Enter the city for the delivery address in snake_case when using a city-based marketplace',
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
        description: 'Choose the country code used to determine delivery options',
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
        description: 'Enter the postal or ZIP code for the delivery address when supported by the marketplace',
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
        displayName: 'Filters',
        name: 'filters',
        type: 'string',
        default: '',
        description: 'Enter a comma-separated list of filters to apply to the offers',
        routing: {
          request: {
            qs: {
              filters: '={{$value}}',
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
        description: 'Enter the page number of offers to retrieve',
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

export const amazon_offers = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/amazon-offers',
};
