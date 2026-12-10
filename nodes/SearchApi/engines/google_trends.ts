import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

const displayOptions = {
  show: {
    resource: ['google_trends'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Trends',
  value: 'google_trends',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'coffee, tea',
    description: 'Enter up to five comma-separated keywords to search for',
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
    displayName: 'Data Type',
    name: 'data_type',
    type: 'options',
    required: true,
    options: [
      { name: 'Geographic Map', value: 'GEO_MAP' },
      { name: 'Related Queries', value: 'RELATED_QUERIES' },
      { name: 'Related Topics', value: 'RELATED_TOPICS' },
      { name: 'Time Series', value: 'TIMESERIES' },
    ],
    default: 'TIMESERIES',
    description: 'Choose the type of Google Trends data to retrieve',
    displayOptions,
    routing: {
      request: {
        qs: {
          data_type: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Geographic Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Geographic Location',
    default: {},
    options: [
      {
        displayName: 'Geographic Location',
        name: 'geo',
        type: 'string',
        default: '',
        placeholder: 'US',
        description: 'Enter a country or region code to limit results to a location',
        routing: {
          request: {
            qs: {
              geo: '={{$value}}',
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
        displayName: 'Timezone Offset',
        name: 'tz',
        type: 'number',
        typeOptions: {
          minValue: -1439,
          maxValue: 1439,
          numberPrecision: 0,
        },
        default: 420,
        description: 'Set the timezone offset in minutes from UTC',
        routing: {
          request: {
            qs: {
              tz: '={{$value}}',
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
        name: 'cat',
        type: 'string',
        default: '0',
        placeholder: '0',
        description: 'Set a category to filter the Trends data',
        routing: {
          request: {
            qs: {
              cat: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Google Property',
        name: 'gprop',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Images', value: 'images' },
          { name: 'News', value: 'news' },
          { name: 'Shopping', value: 'froogle' },
          { name: 'YouTube', value: 'youtube' },
        ],
        default: '',
        description: 'Choose a Google property to search within',
        routing: {
          request: {
            qs: {
              gprop: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Include Low Search Volume',
        name: 'include_low_search_volume',
        type: 'boolean',
        default: false,
        description: 'Whether to include locations with low search volume in geographic map results',
        routing: {
          request: {
            qs: {
              include_low_search_volume: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Region',
        name: 'region',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'City', value: 'CITY' },
          { name: 'Country', value: 'COUNTRY' },
          { name: 'DMA', value: 'DMA' },
          { name: 'Region', value: 'REGION' },
        ],
        default: '',
        description: 'Choose the geographic resolution for map data',
        routing: {
          request: {
            qs: {
              region: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Time Range',
        name: 'time',
        type: 'string',
        default: 'today 12-m',
        placeholder: 'today 12-m',
        description: 'Choose the time range for the Trends data',
        routing: {
          request: {
            qs: {
              time: '={{$value}}',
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

export const google_trends = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-trends',
};
