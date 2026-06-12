import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureApimanagementApimpoliciesApi implements ICredentialType {
        name = 'N8nDevAzureApimanagementApimpoliciesApi';

        displayName = 'Azure Apimanagement Apimpolicies API';

        icon: Icon = { light: 'file:../nodes/AzureApimanagementApimpolicies/azure-apimanagement-apimpolicies.png', dark: 'file:../nodes/AzureApimanagementApimpolicies/azure-apimanagement-apimpolicies.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Apimanagement Apimpolicies API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
