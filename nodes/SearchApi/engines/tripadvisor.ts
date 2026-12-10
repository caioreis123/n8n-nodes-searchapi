import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

const displayOptions = {
  show: {
    resource: ['tripadvisor'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Tripadvisor Search',
  value: 'tripadvisor',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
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
        displayName: 'Tripadvisor Domain',
        name: 'tripadvisor_domain',
        type: 'options',
        options: [
          { name: 'ar.tripadvisor.com', value: 'ar.tripadvisor.com' },
          { name: 'cn.tripadvisor.com', value: 'cn.tripadvisor.com' },
          { name: 'en.tripadvisor.com.hk', value: 'en.tripadvisor.com.hk' },
          { name: 'fr.tripadvisor.be', value: 'fr.tripadvisor.be' },
          { name: 'fr.tripadvisor.ca', value: 'fr.tripadvisor.ca' },
          { name: 'fr.tripadvisor.ch', value: 'fr.tripadvisor.ch' },
          { name: 'it.tripadvisor.ch', value: 'it.tripadvisor.ch' },
          { name: 'no.tripadvisor.com', value: 'no.tripadvisor.com' },
          { name: 'th.tripadvisor.com', value: 'th.tripadvisor.com' },
          { name: 'tripadvisor.at', value: 'tripadvisor.at' },
          { name: 'tripadvisor.be', value: 'tripadvisor.be' },
          { name: 'tripadvisor.ca', value: 'tripadvisor.ca' },
          { name: 'tripadvisor.ch', value: 'tripadvisor.ch' },
          { name: 'tripadvisor.cl', value: 'tripadvisor.cl' },
          { name: 'tripadvisor.co', value: 'tripadvisor.co' },
          { name: 'tripadvisor.co.ID', value: 'tripadvisor.co.id' },
          { name: 'tripadvisor.co.il', value: 'tripadvisor.co.il' },
          { name: 'tripadvisor.co.kr', value: 'tripadvisor.co.kr' },
          { name: 'tripadvisor.co.nz', value: 'tripadvisor.co.nz' },
          { name: 'tripadvisor.co.uk', value: 'tripadvisor.co.uk' },
          { name: 'tripadvisor.co.za', value: 'tripadvisor.co.za' },
          { name: 'tripadvisor.com', value: 'tripadvisor.com' },
          { name: 'tripadvisor.com.ar', value: 'tripadvisor.com.ar' },
          { name: 'tripadvisor.com.au', value: 'tripadvisor.com.au' },
          { name: 'tripadvisor.com.br', value: 'tripadvisor.com.br' },
          { name: 'tripadvisor.com.eg', value: 'tripadvisor.com.eg' },
          { name: 'tripadvisor.com.gr', value: 'tripadvisor.com.gr' },
          { name: 'tripadvisor.com.hk', value: 'tripadvisor.com.hk' },
          { name: 'tripadvisor.com.mx', value: 'tripadvisor.com.mx' },
          { name: 'tripadvisor.com.my', value: 'tripadvisor.com.my' },
          { name: 'tripadvisor.com.pe', value: 'tripadvisor.com.pe' },
          { name: 'tripadvisor.com.ph', value: 'tripadvisor.com.ph' },
          { name: 'tripadvisor.com.sg', value: 'tripadvisor.com.sg' },
          { name: 'tripadvisor.com.tr', value: 'tripadvisor.com.tr' },
          { name: 'tripadvisor.com.tw', value: 'tripadvisor.com.tw' },
          { name: 'tripadvisor.com.ve', value: 'tripadvisor.com.ve' },
          { name: 'tripadvisor.com.vn', value: 'tripadvisor.com.vn' },
          { name: 'tripadvisor.de', value: 'tripadvisor.de' },
          { name: 'tripadvisor.dk', value: 'tripadvisor.dk' },
          { name: 'tripadvisor.es', value: 'tripadvisor.es' },
          { name: 'tripadvisor.fr', value: 'tripadvisor.fr' },
          { name: 'tripadvisor.ie', value: 'tripadvisor.ie' },
          { name: 'tripadvisor.in', value: 'tripadvisor.in' },
          { name: 'tripadvisor.it', value: 'tripadvisor.it' },
          { name: 'tripadvisor.jp', value: 'tripadvisor.jp' },
          { name: 'tripadvisor.nl', value: 'tripadvisor.nl' },
          { name: 'tripadvisor.pt', value: 'tripadvisor.pt' },
          { name: 'tripadvisor.ru', value: 'tripadvisor.ru' },
          { name: 'tripadvisor.se', value: 'tripadvisor.se' },
        ],
        default: 'tripadvisor.com',
        description: 'Choose the Tripadvisor domain for localized results',
        routing: {
          request: {
            qs: {
              tripadvisor_domain: '={{$value}}',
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
        displayName: 'Category',
        name: 'category',
        type: 'options',
        options: [
          { name: 'Destinations', value: 'destinations' },
          { name: 'Forums', value: 'forums' },
          { name: 'Hotels', value: 'hotels' },
          { name: 'Places', value: 'places' },
          { name: 'Restaurants', value: 'restaurants' },
          { name: 'Things to Do', value: 'things_to_do' },
        ],
        default: 'places',
        description: 'Filter results by category',
        routing: {
          request: {
            qs: {
              category: '={{$value}}',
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
        displayName: 'Latitude',
        name: 'lat',
        type: 'number',
        typeOptions: {
          minValue: -90,
          maxValue: 90,
          numberPrecision: 6,
        },
        default: -90,
        description: 'Set the latitude coordinate for a location-based search; use it together with longitude',
        routing: {
          request: {
            qs: {
              lat: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Location',
        name: 'location',
        type: 'string',
        default: '',
        description: 'Set a location name to center the search around',
        routing: {
          request: {
            qs: {
              location: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Longitude',
        name: 'lon',
        type: 'number',
        typeOptions: {
          minValue: -180,
          maxValue: 180,
          numberPrecision: 6,
        },
        default: -180,
        description: 'Set the longitude coordinate for a location-based search; use it together with latitude',
        routing: {
          request: {
            qs: {
              lon: '={{$value}}',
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
        description: 'Set the page number of results to retrieve',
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
        type: 'number',
        typeOptions: {
          minValue: 1,
          maxValue: 100,
          numberPrecision: 0,
        },
        default: 30,
        description: 'Set the number of results to return per page',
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

export const tripadvisor = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/tripadvisor',
};
