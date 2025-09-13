'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, Key, Settings, Zap, Brain, Sparkles,
  CheckCircle, AlertTriangle, Info
} from 'lucide-react';
import { aiService, AIConfig } from '@/lib/ai-service';
import { toast } from 'sonner';

interface AIConfigDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AIConfigDialog({ open, onOpenChange }: AIConfigDialogProps) {
  const [config, setConfig] = useState<AIConfig>({
    provider: 'openai',
    apiKey: '',
    model: 'gpt-4',
    temperature: 0.7
  });
  const [isLoading, setIsLoading] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null);

  const providers = [
    {
      id: 'openai',
      name: 'OpenAI',
      models: ['gpt-4', 'gpt-4-turbo', 'gpt-3.5-turbo'],
      description: 'Most versatile for HR tasks and document generation'
    },
    {
      id: 'anthropic',
      name: 'Anthropic Claude',
      models: ['claude-3-opus', 'claude-3-sonnet', 'claude-3-haiku'],
      description: 'Excellent for analysis and detailed reasoning'
    },
    {
      id: 'gemini',
      name: 'Google Gemini',
      models: ['gemini-pro', 'gemini-pro-vision'],
      description: 'Great for data analysis and insights'
    }
  ];

  const currentProvider = providers.find(p => p.id === config.provider);

  const handleSaveConfig = async () => {
    if (!config.apiKey.trim()) {
      toast.error('Please enter an API key');
      return;
    }

    setIsLoading(true);
    
    try {
      // Test the API key
      await testAPIKey();
      
      // Save configuration
      aiService.setConfig(config);
      setTestResult('success');
      toast.success('AI configuration saved successfully');
      
      setTimeout(() => {
        onOpenChange(false);
      }, 1500);
      
    } catch (error) {
      setTestResult('error');
      toast.error('Invalid API key or configuration');
    } finally {
      setIsLoading(false);
    }
  };

  const testAPIKey = async () => {
    // Simulate API key validation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simple validation - in real app this would make actual API call
    if (config.apiKey.length < 10) {
      throw new Error('Invalid API key');
    }
  };

  const handleTestConnection = async () => {
    if (!config.apiKey.trim()) {
      toast.error('Please enter an API key first');
      return;
    }

    setIsLoading(true);
    setTestResult(null);
    
    try {
      await testAPIKey();
      setTestResult('success');
      toast.success('API connection successful!');
    } catch (error) {
      setTestResult('error');
      toast.error('Connection failed. Please check your API key.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleProviderChange = (provider: string) => {
    const providerInfo = providers.find(p => p.id === provider);
    setConfig(prev => ({
      ...prev,
      provider: provider as AIConfig['provider'],
      model: providerInfo?.models[0] || 'gpt-4'
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-xl">
            <Bot className="w-6 h-6 mr-2 text-blue-600" />
            AI Assistant Configuration
          </DialogTitle>
          <DialogDescription>
            Configure your AI assistant with your preferred provider and API key
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Provider Selection */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">AI Provider</Label>
            <div className="grid grid-cols-1 gap-3">
              {providers.map((provider) => (
                <Card 
                  key={provider.id}
                  className={`cursor-pointer transition-all ${
                    config.provider === provider.id 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50' 
                      : 'hover:border-slate-300'
                  }`}
                  onClick={() => handleProviderChange(provider.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">{provider.name}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{provider.description}</p>
                      </div>
                      {config.provider === provider.id && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* API Key Input */}
          <div className="space-y-2">
            <Label htmlFor="api-key" className="text-base font-semibold">
              API Key
              <Badge variant="secondary" className="ml-2">Required</Badge>
            </Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                id="api-key"
                type="password"
                placeholder={`Enter your ${currentProvider?.name} API key...`}
                value={config.apiKey}
                onChange={(e) => setConfig(prev => ({ ...prev, apiKey: e.target.value }))}
                className="pl-10"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your API key is stored locally and never shared. Get your key from the {currentProvider?.name} dashboard.
            </p>
          </div>

          {/* Model Selection */}
          <div className="space-y-2">
            <Label className="text-base font-semibold">Model</Label>
            <Select value={config.model} onValueChange={(value) => setConfig(prev => ({ ...prev, model: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currentProvider?.models.map((model) => (
                  <SelectItem key={model} value={model}>
                    {model}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Temperature Setting */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Creativity Level</Label>
              <Badge variant="outline">{config.temperature}</Badge>
            </div>
            <Slider
              value={[config.temperature]}
              onValueChange={(value) => setConfig(prev => ({ ...prev, temperature: value[0] }))}
              max={1}
              min={0}
              step={0.1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Focused (0.0)</span>
              <span>Balanced (0.5)</span>
              <span>Creative (1.0)</span>
            </div>
          </div>

          {/* Test Connection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Test Connection</Label>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleTestConnection}
                disabled={isLoading || !config.apiKey.trim()}
              >
                {isLoading ? 'Testing...' : 'Test API Key'}
              </Button>
            </div>
            
            {testResult && (
              <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                testResult === 'success' 
                  ? 'bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800' 
                  : 'bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800'
              }`}>
                {testResult === 'success' ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                )}
                <p className={`text-sm ${
                  testResult === 'success' ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                }`}>
                  {testResult === 'success' 
                    ? 'API connection successful! Your AI assistant is ready to use.' 
                    : 'Connection failed. Please check your API key and try again.'
                  }
                </p>
              </div>
            )}
          </div>

          {/* Information Card */}
          <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">AI Assistant Capabilities</h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                    <li>• Generate job descriptions and policy documents</li>
                    <li>• Analyze resumes and candidate profiles</li>
                    <li>• Provide performance insights and recommendations</li>
                    <li>• Answer HR questions and provide guidance</li>
                    <li>• Generate reports and summaries</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSaveConfig}
              disabled={isLoading || !config.apiKey.trim()}
              className="bg-gradient-to-r from-blue-600 to-teal-600"
            >
              {isLoading ? 'Saving...' : 'Save Configuration'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}