import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['google_finance'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Finance',
  value: 'google_finance',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'NVDA:NASDAQ',
    description: 'Stock, index, mutual fund, or currency symbol to search',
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
        displayName: 'Language',
        name: 'hl',
        type: 'options',
        options: languageOptions([
          'af', 'ak', 'sq', 'am', 'ar', 'hy', 'az', 'eu', 'be', 'bem', 'bn', 'bh', 'xx-bork', 'bs',
          'br', 'bg', 'km', 'ca', 'chr', 'ny', 'zh-cn', 'zh-tw', 'co', 'hr', 'cs', 'da', 'nl',
          'xx-elmer', 'en', 'eo', 'et', 'ee', 'fo', 'tl', 'fi', 'fr', 'fy', 'gaa', 'gl', 'ka', 'de',
          'el', 'kl', 'gn', 'gu', 'xx-hacker', 'ht', 'ha', 'haw', 'iw', 'hi', 'hu', 'is', 'ig',
          'id', 'ia', 'ga', 'it', 'ja', 'jw', 'kn', 'kk', 'rw', 'rn', 'xx-klingon', 'kg', 'ko',
          'kri', 'ku', 'ckb', 'ky', 'lo', 'la', 'lv', 'ln', 'lt', 'loz', 'lg', 'ach', 'mk', 'mg',
          'my', 'ms', 'ml', 'mt', 'mv', 'mi', 'mr', 'mfe', 'mo', 'mn', 'sr-me', 'ne', 'pcm', 'nso',
          'no', 'nn', 'oc', 'or', 'om', 'ps', 'fa', 'xx-pirate', 'pl', 'pt', 'pt-br', 'pt-pt', 'pa',
          'qu', 'ro', 'rm', 'nyn', 'ru', 'gd', 'sr', 'sh', 'st', 'tn', 'crs', 'sn', 'sd', 'si',
          'sk', 'sl', 'so', 'es', 'es-419', 'su', 'sw', 'sv', 'tg', 'ta', 'tt', 'te', 'th', 'ti',
          'to', 'lua', 'tum', 'tr', 'tk', 'tw', 'ug', 'uk', 'ur', 'uz', 'vu', 'vi', 'cy', 'wo',
          'xh', 'yi', 'yo', 'zu',
        ]),
        default: 'en',
        description: 'Interface language code (ISO 639-1)',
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
        displayName: 'Window',
        name: 'window',
        type: 'options',
        options: [
          { name: '1 Day', value: '1D' },
          { name: '1 Month', value: '1M' },
          { name: '1 Year', value: '1Y' },
          { name: '5 Days', value: '5D' },
          { name: '5 Years', value: '5Y' },
          { name: '6 Months', value: '6M' },
          { name: 'Any', value: '' },
          { name: 'Maximum', value: 'MAX' },
          { name: 'Year to Date', value: 'YTD' },
        ],
        default: '',
        description: 'Historical data time window',
        routing: {
          request: {
            qs: {
              window: '={{$value}}',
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

export const google_finance = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-finance',
};
