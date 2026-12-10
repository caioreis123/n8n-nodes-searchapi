import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['apple_app_store'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Apple App Store',
  value: 'apple_app_store',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'term',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. productivity apps',
    description: 'The search term or app name to find',
    displayOptions,
    routing: {
      request: {
        qs: {
          term: '={{$value}}',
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
          'al', 'dz', 'ao', 'ai', 'ag', 'ar', 'am', 'au', 'at', 'az', 'bs', 'bh', 'bb', 'by', 'be',
          'bz', 'bj', 'bm', 'bt', 'bo', 'bw', 'br', 'vg', 'bn', 'bg', 'bf', 'kh', 'ca', 'cv', 'ky',
          'cl', 'td', 'cn', 'co', 'cd', 'cr', 'hr', 'cy', 'cz', 'dk', 'dm', 'do', 'ec', 'eg', 'sv',
          'ee', 'fj', 'fi', 'fr', 'de', 'gm', 'gb', 'gh', 'gr', 'gd', 'gt', 'gw', 'gy', 'hn', 'hk',
          'hu', 'is', 'in', 'id', 'ie', 'il', 'it', 'jm', 'jp', 'jo', 'kz', 'ke', 'kw', 'kg', 'la',
          'lv', 'lb', 'lr', 'li', 'lt', 'lu', 'mo', 'mk', 'mg', 'mw', 'my', 'ml', 'mt', 'mr', 'mu',
          'mx', 'fm', 'md', 'mn', 'ms', 'mz', 'na', 'np', 'nl', 'nz', 'ni', 'ne', 'ng', 'no', 'om',
          'pk', 'pw', 'pa', 'pg', 'py', 'pe', 'ph', 'pl', 'pt', 'qa', 'ro', 'ru', 'st', 'sa', 'sn',
          'sc', 'sl', 'sg', 'sk', 'si', 'sb', 'za', 'kr', 'es', 'lk', 'kn', 'lc', 'vc', 'sr', 'sz',
          'se', 'ch', 'tw', 'tj', 'tz', 'th', 'tt', 'tn', 'tr', 'tm', 'tc', 'ug', 'ua', 'ae', 'us',
          'uy', 'uz', 've', 'vn', 'ye', 'zw',
        ]),
        default: 'us',
        description: 'The two-letter country code for the App Store storefront',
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
        name: 'lang',
        type: 'options',
        options: languageOptions([
          'pt-br', 'it-it', 'hi-in', 'ca-es', 'es-es', 'zh-tw', 'th-th', 'da-dk', 'fi-fi', 'en-gb',
          'nl-nl', 'pl-pl', 'ro-ro', 'zh-cn', 'no-no', 'pt-pt', 'de-ch', 'uk-ua', 'en-us', 'vi-vi',
          'sv-se', 'en-ca', 'fr-fr', 'sk-sk', 'zh-hk', 'hr-hr', 'en-au', 'ko-kr', 'tr-tr', 'el-gr',
          'ms-my', 'id-id', 'cs-cz', 'hu-hu', 'fr-ca', 'es-mx', 'de-de', 'ru-ru', 'ja-jp',
        ]),
        default: 'en-us',
        description: 'The language and locale code for results',
        routing: {
          request: {
            qs: {
              lang: '={{$value}}',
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
        displayName: 'Results Per Page',
        name: 'num',
        type: 'number',
        typeOptions: {
          minValue: 1,
          maxValue: 200,
          numberPrecision: 0,
        },
        default: 10,
        description: 'The maximum number of results to return; Apple may return fewer',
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
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filters',
    default: {},
    options: [
      {
        displayName: 'App Property',
        name: 'property',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Developer', value: 'developer' },
        ],
        default: '',
        description: 'Filter by app property; developer returns apps Apple lists for the developer named in the search query',
        routing: {
          request: {
            qs: {
              property: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Include Explicit Content',
        name: 'include_explicit',
        type: 'options',
        options: [
          { name: 'No', value: 'false' },
          { name: 'Yes', value: 'true' },
        ],
        default: 'true',
        description: 'Whether to include apps with explicit content',
        routing: {
          request: {
            qs: {
              include_explicit: '={{$value}}',
            },
          },
        },
      },
    ],
    displayOptions,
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
        default: 'mobile',
        description: 'The device type to filter results by',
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

export const apple_app_store = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/apple-app-store',
};
