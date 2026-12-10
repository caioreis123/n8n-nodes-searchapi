import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';
import { countryOptions, languageOptions } from '../shared/options';

const displayOptions = {
  show: {
    resource: ['google_events'],
  },
};

const resource: INodePropertyOptions = {
  name: 'Google Events',
  value: 'google_events',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. live music',
    description: 'Search query for events',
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
    displayName: 'Geographic Location',
    name: 'geographic_location',
    type: 'collection',
    placeholder: 'Add Geographic Location',
    default: {},
    options: [
      {
        displayName: 'Country',
        name: 'gl',
        type: 'options',
        options: countryOptions([
          '', 'ae', 'ag', 'ai', 'al', 'am', 'ar', 'at', 'au', 'az', 'ba', 'bd', 'be', 'bg', 'bh',
          'br', 'bs', 'by', 'bz', 'ca', 'cg', 'ch', 'cl', 'cm', 'cn', 'co', 'cr', 'cw', 'cy', 'cz',
          'de', 'dk', 'do', 'ec', 'ee', 'eg', 'es', 'fi', 'fj', 'fr', 'gb', 'ge', 'gg', 'gh', 'gi',
          'gr', 'gt', 'hk', 'hn', 'hr', 'hu', 'id', 'ie', 'il', 'im', 'in', 'is', 'it', 'je', 'jm',
          'jo', 'jp', 'ke', 'kh', 'kr', 'kz', 'lb', 'lk', 'lt', 'lu', 'lv', 'ma', 'mc', 'me', 'ml',
          'mm', 'mo', 'mt', 'mu', 'mw', 'mx', 'ng', 'ni', 'nl', 'no', 'np', 'nz', 'om', 'pa', 'pe',
          'ph', 'pk', 'pl', 'pr', 'pt', 'py', 'qa', 're', 'ro', 'rs', 'ru', 'sa', 'se', 'sg', 'si',
          'sk', 'sm', 'sn', 'sv', 'sx', 'th', 'tn', 'tr', 'tt', 'tw', 'tz', 'ua', 'ug', 'um', 'us',
          'uy', 'uz', 'va', 've', 'vg', 'vi', 'vn', 'za', 'zm', 'zw',
        ]),
        default: '',
        description: 'Two-letter country code to target event results across a country',
        routing: {
          request: {
            qs: {
              gl: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Location',
        name: 'location',
        type: 'string',
        default: '',
        placeholder: 'e.g. New York',
        description: 'Location to target for the event search',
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
        description: 'Google-encoded location to target event results',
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
        displayName: 'Language',
        name: 'hl',
        type: 'options',
        options: languageOptions([
          '', 'en',
        ]),
        default: '',
        description: 'Language of the results; Google Events accepts English only',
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

export const google_events = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/google-events',
};
