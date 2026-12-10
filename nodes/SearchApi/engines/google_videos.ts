import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

const displayOptions = {
  show: {
    resource: ['google_videos'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Videos',
  value: 'google_videos',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'Search videos',
    description: 'Search query for Google Videos',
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
    displayName: 'Device',
    name: 'device',
    type: 'collection',
    placeholder: 'Add Device',
    default: {},
    options: [
      {
        displayName: 'Device',
        name: 'device',
        type: 'options',
        options: [
          { name: 'Desktop', value: 'desktop' },
          { name: 'Mobile', value: 'mobile' },
          { name: 'Tablet', value: 'tablet' },
        ],
        default: 'desktop',
        description: 'Device type used to retrieve search results',
        routing: {
          request: {
            qs: {
              device: '={{$value}}',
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
        displayName: 'Location',
        name: 'location',
        type: 'string',
        default: '',
        placeholder: 'New York, United States',
        description: 'Location used to tailor search results',
        routing: {
          request: {
            qs: {
              location: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'UULE',
        name: 'uule',
        type: 'string',
        default: '',
        description: 'Google-encoded location used to tailor search results',
        routing: {
          request: {
            qs: {
              uule: '={{$value}}',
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
        name: 'gl',
        type: 'string',
        default: 'us',
        placeholder: 'us',
        description: 'Country used to tailor search results',
        routing: {
          request: {
            qs: {
              gl: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Country Restriction',
        name: 'cr',
        type: 'string',
        default: '',
        placeholder: 'countryUS',
        description: 'Restrict results to documents from a specified country using an ISO 3166-1 Alpha-2 code',
        routing: {
          request: {
            qs: {
              cr: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Interface Language',
        name: 'hl',
        type: 'string',
        default: 'en',
        placeholder: 'en',
        description: 'Language used for the Google interface',
        routing: {
          request: {
            qs: {
              hl: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Language Restriction',
        name: 'lr',
        type: 'string',
        default: '',
        placeholder: 'lang_en',
        description: 'Restrict results to documents in a specified language',
        routing: {
          request: {
            qs: {
              lr: '={{$value}}',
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
        displayName: 'Advanced Search Parameters',
        name: 'tbs',
        type: 'string',
        default: '',
        description: 'Specify advanced Google search parameters',
        routing: {
          request: {
            qs: {
              tbs: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Auto-Correction',
        name: 'nfpr',
        type: 'options',
        options: [
          { name: 'Default', value: '0' },
          { name: 'Disable Auto-Correction', value: '1' },
        ],
        default: '0',
        description: 'Choose whether Google applies query auto-correction',
        routing: {
          request: {
            qs: {
              nfpr: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Captioned',
        name: 'captioned',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Closed Captions', value: 'closed' },
        ],
        default: '',
        description: 'Filter results to videos with closed captions',
        routing: {
          request: {
            qs: {
              captioned: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Duplicate Content Filter',
        name: 'filter',
        type: 'options',
        options: [
          { name: 'Filter Duplicate Content', value: '1' },
          { name: 'Include Similar Results', value: '0' },
        ],
        default: '1',
        description: 'Choose whether Google filters duplicate content from the results',
        routing: {
          request: {
            qs: {
              filter: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Duration',
        name: 'duration',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Long', value: 'long' },
          { name: 'Medium', value: 'medium' },
          { name: 'Short', value: 'short' },
        ],
        default: '',
        description: 'Filter results by video duration',
        routing: {
          request: {
            qs: {
              duration: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Quality',
        name: 'quality',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'High', value: 'high' },
        ],
        default: '',
        description: 'Filter results by video quality',
        routing: {
          request: {
            qs: {
              quality: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'SafeSearch',
        name: 'safe',
        type: 'options',
        options: [
          { name: 'Active', value: 'active' },
          { name: 'Blur', value: 'blur' },
          { name: 'Off', value: 'off' },
        ],
        default: 'blur',
        description: 'Set the SafeSearch filtering level',
        routing: {
          request: {
            qs: {
              safe: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Source',
        name: 'source',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'CBS News', value: 'cbsnews' },
          { name: 'CNBC', value: 'cncc' },
          { name: 'CNN', value: 'cnn' },
          { name: 'Facebook', value: 'facebook' },
          { name: 'Fox News', value: 'foxnews' },
          { name: 'NBC News', value: 'nbcnews' },
          { name: 'TED', value: 'ted' },
          { name: 'TikTok', value: 'tiktok' },
          { name: 'Times Now News', value: 'timesnownews' },
          { name: 'Twitter', value: 'twitter' },
          { name: 'YouTube', value: 'youtube' },
        ],
        default: '',
        description: 'Filter results by video source',
        routing: {
          request: {
            qs: {
              source: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Time Period',
        name: 'time_period',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Last Day', value: 'last_day' },
          { name: 'Last Hour', value: 'last_hour' },
          { name: 'Last Month', value: 'last_month' },
          { name: 'Last Week', value: 'last_week' },
          { name: 'Last Year', value: 'last_year' },
        ],
        default: '',
        description: 'Filter results by when the video was published',
        routing: {
          request: {
            qs: {
              time_period: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Time Period Max',
        name: 'time_period_max',
        type: 'string',
        default: '',
        placeholder: 'MM/DD/YYYY',
        description: 'Set the end date for a custom time period in MM/DD/YYYY format',
        routing: {
          request: {
            qs: {
              time_period_max: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Time Period Min',
        name: 'time_period_min',
        type: 'string',
        default: '',
        placeholder: 'MM/DD/YYYY',
        description: 'Set the start date for a custom time period in MM/DD/YYYY format',
        routing: {
          request: {
            qs: {
              time_period_min: '={{$value}}',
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
        displayName: 'Page',
        name: 'page',
        type: 'number',
        typeOptions: {
          minValue: 1,
          numberPrecision: 0,
        },
        default: 1,
        description: 'Page number to retrieve, starting from 1',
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

export const google_videos = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-videos',
};
