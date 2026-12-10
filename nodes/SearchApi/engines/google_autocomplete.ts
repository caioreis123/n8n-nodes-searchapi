import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['google_autocomplete'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Autocomplete',
  value: 'google_autocomplete',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'coffee near me',
    description: 'Search query for which to get autocomplete suggestions',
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
        name: 'gl',
        type: 'options',
        options: countryOptions([
          'af', 'al', 'dz', 'as', 'ad', 'ao', 'ai', 'aq', 'ag', 'ar', 'am', 'aw', 'au', 'at', 'az',
          'bs', 'bh', 'bd', 'bb', 'by', 'be', 'bz', 'bj', 'bm', 'bt', 'bo', 'ba', 'bw', 'bv', 'br',
          'io', 'bn', 'bg', 'bf', 'bi', 'kh', 'cm', 'ca', 'cv', 'ky', 'cf', 'td', 'cl', 'cn', 'cx',
          'cc', 'co', 'km', 'cg', 'cd', 'ck', 'cr', 'ci', 'hr', 'cu', 'cy', 'cz', 'dk', 'dj', 'dm',
          'do', 'ec', 'eg', 'sv', 'gq', 'er', 'ee', 'et', 'fk', 'fo', 'fj', 'fi', 'fr', 'gf', 'pf',
          'tf', 'ga', 'gm', 'ge', 'de', 'gh', 'gi', 'gr', 'gl', 'gd', 'gp', 'gu', 'gt', 'gn', 'gw',
          'gy', 'ht', 'hm', 'va', 'hn', 'hk', 'hu', 'is', 'in', 'id', 'ir', 'iq', 'ie', 'il', 'it',
          'jm', 'jp', 'jo', 'kz', 'ke', 'ki', 'kp', 'kr', 'kw', 'kg', 'la', 'lv', 'lb', 'ls', 'lr',
          'ly', 'li', 'lt', 'lu', 'mo', 'mk', 'mg', 'mw', 'my', 'mv', 'ml', 'mt', 'mh', 'mq', 'mr',
          'mu', 'yt', 'mx', 'fm', 'md', 'mc', 'mn', 'ms', 'ma', 'mz', 'mm', 'na', 'nr', 'np', 'nl',
          'nc', 'nz', 'ni', 'ne', 'ng', 'nu', 'nf', 'mp', 'no', 'om', 'pk', 'pw', 'ps', 'pa', 'pg',
          'py', 'pe', 'ph', 'pn', 'pl', 'pt', 'pr', 'qa', 're', 'ro', 'ru', 'rw', 'sh', 'kn', 'lc',
          'pm', 'vc', 'ws', 'sm', 'st', 'sa', 'sn', 'rs', 'sc', 'sl', 'sg', 'sk', 'si', 'sb', 'so',
          'za', 'gs', 'es', 'lk', 'sd', 'sr', 'sj', 'sz', 'se', 'ch', 'sy', 'tw', 'tj', 'tz', 'th',
          'tl', 'tg', 'tk', 'to', 'tt', 'tn', 'tr', 'tm', 'tc', 'tv', 'ug', 'ua', 'ae', 'uk', 'gb',
          'us', 'um', 'uy', 'uz', 'vu', 've', 'vn', 'vg', 'vi', 'wf', 'eh', 'ye', 'zm', 'zw', 'gg',
          'je', 'im', 'me',
        ]),
        default: 'us',
        description: 'Country for the autocomplete suggestions, using an ISO 3166-1 alpha-2 country code',
        routing: {
          request: {
            qs: {
              gl: '={{$value}}',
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
        description: 'Language for the autocomplete suggestions, using an ISO 639-1 two-letter code',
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
    displayName: 'Search Params',
    name: 'search_params',
    type: 'collection',
    placeholder: 'Add Search Params',
    default: {},
    options: [
      {
        displayName: 'Client',
        name: 'client',
        type: 'options',
        options: [
          { name: 'Chrome', value: 'chrome' },
          { name: 'Chrome Omni', value: 'chrome-omni' },
          { name: 'Firefox', value: 'firefox' },
          { name: 'GWS Wiz', value: 'gws-wiz' },
          { name: 'GWS Wiz Local', value: 'gws-wiz-local' },
          { name: 'Psy AB', value: 'psy-ab' },
          { name: 'Safari', value: 'safari' },
          { name: 'Toolbar', value: 'toolbar' },
          { name: 'YouTube', value: 'youtube' },
        ],
        default: 'chrome',
        description: 'Client type that determines the response format',
        routing: {
          request: {
            qs: {
              client: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Cursor Position',
        name: 'cp',
        type: 'number',
        typeOptions: {
          minValue: 0,
          numberPrecision: 0,
        },
        default: 0,
        description: 'Zero-based cursor position in the search query',
        routing: {
          request: {
            qs: {
              cp: '={{$value}}',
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

export const google_autocomplete = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-autocomplete',
};
