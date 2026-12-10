import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

const displayOptions = {
  show: {
    resource: ['google_patents'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Patents',
  value: 'google_patents',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g., renewable energy AND battery',
    description: 'Search Google Patents using keywords and operators such as AND and OR',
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
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'After',
        name: 'after',
        type: 'string',
        default: '',
        placeholder: 'e.g., priority:20200101',
        description: 'Restrict results to dates after YYYYMMDD or type:YYYYMMDD, where type is priority, filing, or publication',
        routing: {
          request: {
            qs: {
              after: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Assignee',
        name: 'assignee',
        type: 'string',
        default: '',
        placeholder: 'e.g., Example Corporation',
        description: 'Filter results by assignee names, separating multiple names with commas',
        routing: {
          request: {
            qs: {
              assignee: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Before',
        name: 'before',
        type: 'string',
        default: '',
        placeholder: 'e.g., filing:20240101',
        description: 'Restrict results to dates before YYYYMMDD or type:YYYYMMDD, where type is priority, filing, or publication',
        routing: {
          request: {
            qs: {
              before: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Clustered',
        name: 'clustered',
        type: 'boolean',
        default: false,
        description: 'Whether to group results by CPC classification',
        routing: {
          request: {
            qs: {
              clustered: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Countries',
        name: 'countries',
        type: 'string',
        default: '',
        placeholder: 'e.g., US,EP,WO',
        description: 'Filter results by country or patent organization codes, separating multiple values with commas',
        routing: {
          request: {
            qs: {
              countries: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Duplicates',
        name: 'dups',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Language', value: 'language' },
          { name: 'Patent Family', value: 'family' },
        ],
        default: '',
        description: 'Choose how duplicate results are handled',
        routing: {
          request: {
            qs: {
              dups: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Inventor',
        name: 'inventor',
        type: 'string',
        default: '',
        placeholder: 'e.g., Ada Lovelace, Grace Hopper',
        description: 'Filter results by inventor names, separating multiple names with commas',
        routing: {
          request: {
            qs: {
              inventor: '={{$value}}',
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
          { name: 'Arabic', value: 'ARABIC' },
          { name: 'Chinese', value: 'CHINESE' },
          { name: 'Danish', value: 'DANISH' },
          { name: 'Dutch', value: 'DUTCH' },
          { name: 'English', value: 'ENGLISH' },
          { name: 'Finnish', value: 'FINNISH' },
          { name: 'French', value: 'FRENCH' },
          { name: 'German', value: 'GERMAN' },
          { name: 'Italian', value: 'ITALIAN' },
          { name: 'Japanese', value: 'JAPANESE' },
          { name: 'Korean', value: 'KOREAN' },
          { name: 'Norwegian', value: 'NORWEGIAN' },
          { name: 'Portuguese', value: 'PORTUGUESE' },
          { name: 'Russian', value: 'RUSSIAN' },
          { name: 'Spanish', value: 'SPANISH' },
          { name: 'Swedish', value: 'SWEDISH' },
        ],
        default: '',
        description: 'Filter results by language',
        routing: {
          request: {
            qs: {
              language: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Litigation',
        name: 'litigation',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'No', value: 'NO' },
          { name: 'Yes', value: 'YES' },
        ],
        default: '',
        description: 'Filter patent results by litigation status',
        routing: {
          request: {
            qs: {
              litigation: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Patent Status',
        name: 'patent_status',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Application', value: 'APPLICATION' },
          { name: 'Grant', value: 'GRANT' },
        ],
        default: '',
        description: 'Filter patent results by status',
        routing: {
          request: {
            qs: {
              patent_status: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Patent Type',
        name: 'patent_type',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Design', value: 'DESIGN' },
          { name: 'Patent', value: 'PATENT' },
        ],
        default: '',
        description: 'Filter patent results by type',
        routing: {
          request: {
            qs: {
              patent_type: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Patents',
        name: 'patents',
        type: 'boolean',
        default: false,
        description: 'Whether to include patent results',
        routing: {
          request: {
            qs: {
              patents: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Scholar',
        name: 'scholar',
        type: 'boolean',
        default: false,
        description: 'Whether to include scholarly article results',
        routing: {
          request: {
            qs: {
              scholar: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Sort',
        name: 'sort',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Newest First', value: 'new' },
          { name: 'Oldest First', value: 'old' },
        ],
        default: '',
        description: 'Choose the filing-date sort order',
        routing: {
          request: {
            qs: {
              sort: '={{$value}}',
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
          minValue: 0,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Page of results to return',
        routing: {
          request: {
            qs: {
              page: '={{$value || ""}}',
            },
          },
        },
      },
      {
        displayName: 'Results Per Page',
        name: 'num',
        type: 'number',
        typeOptions: {
          minValue: 0,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Number of results to display per page',
        routing: {
          request: {
            qs: {
              num: '={{$value || ""}}',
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

export const google_patents = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-patents',
};
