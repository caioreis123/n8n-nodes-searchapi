import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { localeOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['duckduckgo_news'],
  },
};

const resource: INodePropertyOptions = {
  name: 'DuckDuckGo News',
  value: 'duckduckgo_news',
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
        displayName: 'Locale',
        name: 'locale',
        type: 'options',
        options: localeOptions([
          'xa-ar', 'xa-en', 'ar-es', 'au-en', 'at-de', 'be-fr', 'be-nl', 'br-pt', 'ca-en', 'ca-fr',
          'ct-ca', 'cl-es', 'cn-zh', 'dk-da', 'fi-fi', 'fr-fr', 'de-de', 'hk-tzh', 'in-en', 'id-id',
          'id-en', 'ie-en', 'il-he', 'it-it', 'jp-jp', 'kr-kr', 'xl-es', 'my-ms', 'my-en', 'mx-es',
          'nl-nl', 'nz-en', 'ph-en', 'ph-tl', 'pl-pl', 'pt-pt', 'ru-ru', 'sg-en', 'za-en', 'es-es',
          'se-sv', 'ch-de', 'ch-fr', 'ch-it', 'tw-tzh', 'th-th', 'tr-tr', 'uk-en', 'us-en', 'ue-es',
          'vn-vi', 'wt-wt',
        ]),
        default: 'us-en',
        description: 'Set the country and language for the news feed',
        routing: {
          request: {
            qs: {
              locale: '={{$value}}',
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
        displayName: 'Time Period',
        name: 'time_period',
        type: 'options',
        options: [
          { name: 'Any Time', value: 'any_time' },
          { name: 'Past Day', value: 'past_day' },
          { name: 'Past Month', value: 'past_month' },
          { name: 'Past Week', value: 'past_week' },
        ],
        default: 'any_time',
        description: 'Limit results to articles published within the selected time period',
        routing: {
          request: {
            qs: {
              time_period: '={{$value}}',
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
        displayName: 'Next Page Token',
        name: 'next_page_token',
        type: 'string',
        typeOptions: { password: true },
        default: '',
        description: 'Use a token from the response pagination object to retrieve the next page of results',
        routing: {
          request: {
            qs: {
              next_page_token: '={{$value}}',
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

export const duckduckgo_news = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/duckduckgo-news-api',
};
