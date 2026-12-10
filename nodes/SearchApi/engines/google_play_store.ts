import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['google_play_store'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Play Store',
  value: 'google_play_store',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Store',
    name: 'store',
    type: 'options',
    required: true,
    options: [
      { name: 'Apps', value: 'apps' },
      { name: 'Books', value: 'books' },
      { name: 'Games', value: 'games' },
      { name: 'Movies', value: 'movies' },
    ],
    default: 'apps',
    description: 'Choose the type of store content to search',
    displayOptions,
    routing: {
      request: {
        qs: {
          store: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'Search Google Play Store',
    description: 'Enter a search query term',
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
        displayName: 'Age',
        name: 'age',
        type: 'options',
        options: [
          { name: 'Age Range 1', value: 'AGE_RANGE1' },
          { name: 'Age Range 2', value: 'AGE_RANGE2' },
          { name: 'Age Range 3', value: 'AGE_RANGE3' },
          { name: 'Any', value: '' },
        ],
        default: '',
        description: 'Filter results by age range',
        routing: {
          request: {
            qs: {
              age: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Category',
        name: 'category',
        type: 'string',
        default: '',
        description: 'Filter results by store category',
        routing: {
          request: {
            qs: {
              category: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Chart',
        name: 'chart',
        type: 'string',
        default: '',
        description: 'Choose a top charts identifier',
        routing: {
          request: {
            qs: {
              chart: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Price',
        name: 'price',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Free', value: '1' },
          { name: 'Paid', value: '2' },
        ],
        default: '',
        description: 'Filter results by price',
        routing: {
          request: {
            qs: {
              price: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Store Device',
        name: 'store_device',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Car', value: 'car' },
          { name: 'Chromebook', value: 'chromebook' },
          { name: 'Phone', value: 'phone' },
          { name: 'Tablet', value: 'tablet' },
          { name: 'TV', value: 'tv' },
          { name: 'Watch', value: 'watch' },
          { name: 'Windows', value: 'windows' },
        ],
        default: '',
        description: 'Filter app and game results by device type',
        routing: {
          request: {
            qs: {
              store_device: '={{$value}}',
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
        description: 'Enter the token to retrieve the next page of results',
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
        description: 'Set the country for localized results using an ISO 3166-1 alpha-2 code',
        routing: {
          request: {
            qs: {
              gl: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Interface Language',
        name: 'hl',
        type: 'options',
        options: languageOptions([
          'af', 'ak', 'sq', 'am', 'ar', 'hy', 'az', 'ban', 'eu', 'be', 'bem', 'bn', 'bs', 'br',
          'bg', 'km', 'ca', 'ceb', 'chr', 'ny', 'zh-cn', 'zh-tw', 'co', 'hr', 'cs', 'da', 'nl',
          'en', 'eo', 'et', 'ee', 'fo', 'fil', 'tl', 'fi', 'fr', 'fy', 'gaa', 'gl', 'ka', 'de',
          'el', 'gn', 'gu', 'ht', 'ha', 'haw', 'iw', 'hi', 'hu', 'is', 'ig', 'id', 'ia', 'ga', 'it',
          'ja', 'jw', 'kn', 'kk', 'rw', 'rn', 'kg', 'ko', 'kri', 'ku', 'ckb', 'ky', 'lo', 'la',
          'lv', 'ln', 'lt', 'loz', 'lg', 'ach', 'mk', 'mg', 'my', 'ms', 'ml', 'mt', 'mi', 'mr',
          'mfe', 'mo', 'mn', 'sr-me', 'ne', 'pcm', 'nso', 'no', 'nn', 'oc', 'or', 'om', 'ps', 'fa',
          'pl', 'pt', 'pt-br', 'pt-pt', 'pa', 'qu', 'ro', 'rm', 'nyn', 'ru', 'gd', 'sr', 'sr-latn',
          'sh', 'st', 'tn', 'crs', 'sn', 'sd', 'si', 'sk', 'sl', 'so', 'es', 'es-419', 'su', 'sw',
          'sv', 'tg', 'ta', 'tt', 'te', 'th', 'ti', 'to', 'lua', 'tum', 'tr', 'tk', 'tw', 'ug',
          'uk', 'ur', 'uz', 'vi', 'cy', 'wo', 'xh', 'yi', 'yo', 'zu',
        ]),
        default: 'en',
        description: 'Set the interface language using an ISO 639-1 code',
        routing: {
          request: {
            qs: {
              hl: '={{$value}}',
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

export const google_play_store = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-play-store',
};
