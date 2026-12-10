import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['google_lens'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Lens',
  value: 'google_lens',
};

const properties: INodeProperties[] = [
  {
    displayName: 'URL',
    name: 'url',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'https://example.com/image.jpg',
    description: 'Provide a publicly accessible image URL to search',
    displayOptions,
    routing: {
      request: {
        qs: {
          url: '={{$value}}',
        },
      },
    },
  },
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    default: '',
    placeholder: 'red running shoes',
    description: 'Refine results with a query; available only for all or visual_matches searches',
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
        displayName: 'Country',
        name: 'country',
        type: 'options',
        options: countryOptions([
          '', 'ae', 'af', 'ag', 'ai', 'al', 'am', 'ao', 'ar', 'at', 'au', 'aw', 'az', 'ba', 'bb',
          'bd', 'be', 'bg', 'bh', 'bj', 'bn', 'bo', 'br', 'bs', 'bw', 'by', 'bz', 'ca', 'cg', 'ch',
          'ci', 'cl', 'cm', 'cn', 'co', 'cr', 'cv', 'cy', 'cz', 'de', 'dk', 'do', 'dz', 'ec', 'ee',
          'eg', 'es', 'et', 'fi', 'fr', 'gb', 'ge', 'gh', 'gp', 'gr', 'gt', 'gy', 'hk', 'hn', 'hr',
          'ht', 'hu', 'id', 'ie', 'il', 'in', 'iq', 'is', 'it', 'jm', 'jo', 'jp', 'ke', 'kg', 'kh',
          'kr', 'kw', 'ky', 'kz', 'la', 'lb', 'lc', 'lk', 'lt', 'lu', 'lv', 'ly', 'ma', 'md', 'me',
          'mg', 'mk', 'ml', 'mm', 'mn', 'mo', 'mq', 'mt', 'mu', 'mv', 'mx', 'my', 'mz', 'na', 'nc',
          'ng', 'ni', 'nl', 'no', 'np', 'nz', 'om', 'pa', 'pe', 'ph', 'pk', 'pl', 'pr', 'ps', 'pt',
          'py', 'qa', 're', 'ro', 'rs', 'ru', 'sa', 'sc', 'sd', 'se', 'sg', 'si', 'sk', 'sn', 'sr',
          'sv', 'th', 'tn', 'tr', 'tt', 'tw', 'tz', 'ua', 'ug', 'us', 'uy', 'uz', 'vc', 've', 'vn',
          'xk', 'ye', 'za', 'zm', 'zw',
        ]),
        default: '',
        description: 'Set the country used to localize results',
        routing: {
          request: {
            qs: {
              country: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Language',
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
        description: 'Set the language for the search interface',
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
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'Crop',
        name: 'crop',
        type: 'string',
        default: '',
        placeholder: '0.1;0.2;0.6;0.8',
        description: 'Set the image region to search using normalized left;top;right;bottom coordinates between 0 and 1',
        routing: {
          request: {
            qs: {
              crop: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Safe Search',
        name: 'safe_search',
        type: 'options',
        options: [
          { name: 'Active', value: 'active' },
          { name: 'Any', value: '' },
          { name: 'Blur', value: 'blur' },
          { name: 'Off', value: 'off' },
        ],
        default: '',
        description: 'Choose a safe search filter; available only for exact_matches searches',
        routing: {
          request: {
            qs: {
              safe_search: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Search Type',
        name: 'search_type',
        type: 'options',
        options: [
          { name: 'All', value: 'all' },
          { name: 'Exact Matches', value: 'exact_matches' },
          { name: 'Visual Matches', value: 'visual_matches' },
        ],
        default: 'all',
        description: 'Choose the type of search results to return',
        routing: {
          request: {
            qs: {
              search_type: '={{$value}}',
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

export const google_lens = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-lens',
};
