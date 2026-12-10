import { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

const displayOptions = {
  show: {
    resource: ['github_search'],
  },
};

const resource: INodePropertyOptions = {
  name: 'GitHub Search',
  value: 'github_search',
};

const properties: INodeProperties[] = [
  {
    displayName: 'Search Query',
    name: 'q',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'language:ruby stars:>1000 topic:cli',
    description: 'Enter a GitHub search query, including search qualifiers',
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
    displayName: 'Search Type',
    name: 'type',
    type: 'options',
    options: [
      { name: 'Commits', value: 'commits' },
      { name: 'Discussions', value: 'discussions' },
      { name: 'Gists', value: 'gists' },
      { name: 'Issues', value: 'issues' },
      { name: 'Marketplace', value: 'marketplace' },
      { name: 'Packages', value: 'packages' },
      { name: 'Pull Requests', value: 'pull_requests' },
      { name: 'Repositories', value: 'repositories' },
      { name: 'Topics', value: 'topics' },
      { name: 'Users', value: 'users' },
      { name: 'Wikis', value: 'wikis' },
    ],
    default: 'repositories',
    description: 'Choose which GitHub search vertical to query',
    displayOptions,
    routing: {
      request: {
        qs: {
          type: '={{$value}}',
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
        displayName: 'Sort By',
        name: 'sort',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Author Date', value: 'author_date' },
          { name: 'Comments', value: 'comments' },
          { name: 'Committer Date', value: 'committer_date' },
          { name: 'Created', value: 'created' },
          { name: 'Downloads', value: 'downloads' },
          { name: 'Followers', value: 'followers' },
          { name: 'Forks', value: 'forks' },
          { name: 'Help Wanted Issues', value: 'help_wanted_issues' },
          { name: 'Interactions', value: 'interactions' },
          { name: 'Joined', value: 'joined' },
          { name: 'Popularity', value: 'popularity' },
          { name: 'Reactions', value: 'reactions' },
          { name: 'Repositories', value: 'repositories' },
          { name: 'Stars', value: 'stars' },
          { name: 'Updated', value: 'updated' },
        ],
        default: '',
        description: 'Sort results by a field supported by the selected search type; omit to use Best Match',
        routing: {
          request: {
            qs: {
              sort: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Sort Order',
        name: 'order',
        type: 'options',
        options: [
          { name: 'Any', value: '' },
          { name: 'Ascending', value: 'asc' },
          { name: 'Descending', value: 'desc' },
        ],
        default: '',
        description: 'Choose the sort direction; this parameter requires Sort By to be set',
        routing: {
          request: {
            qs: {
              order: '={{$value}}',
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
        displayName: 'Page Number',
        name: 'page',
        type: 'number',
        typeOptions: {
          minValue: 1,
          maxValue: 100,
          numberPrecision: 0,
        },
        default: 1,
        description: 'Choose the page of results to retrieve; GitHub allows pages 1 through 100',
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

export const github_search = {
  resource,
  properties,
  docsUrl: 'https://www.searchapi.io/docs/github-search',
};
