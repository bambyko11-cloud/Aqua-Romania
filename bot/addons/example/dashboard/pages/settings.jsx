import React, { useState } from 'react';

export default function ExampleSettingsPage() {
    const [enabled, setEnabled] = useState(true);
    const [welcomeMessage, setWelcomeMessage] = useState('Welcome to the server!');

    return (
        <div className="px-4 lg:px-6 space-y-6">
            <div className="glass-card p-6">
                <h1 className="text-xl font-bold text-foreground mb-6">Example Addon Settings</h1>
                
                <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 glass-subtle rounded-xl">
                        <div>
                            <h3 className="text-sm font-medium text-foreground">Enable Addon</h3>
                            <p className="text-xs text-muted-foreground mt-1">
                                Toggle the addon on or off
                            </p>
                        </div>
                        <button
                            onClick={() => setEnabled(!enabled)}
                            className={`relative w-12 h-6 rounded-full transition-colors ${
                                enabled ? 'bg-primary' : 'bg-secondary'
                            }`}
                        >
                            <span 
                                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                                    enabled ? 'left-7' : 'left-1'
                                }`}
                            />
                        </button>
                    </div>

                    <div className="p-4 glass-subtle rounded-xl">
                        <h3 className="text-sm font-medium text-foreground mb-2">Welcome Message</h3>
                        <p className="text-xs text-muted-foreground mb-3">
                            The message to send when a new member joins
                        </p>
                        <input
                            type="text"
                            value={welcomeMessage}
                            onChange={(e) => setWelcomeMessage(e.target.value)}
                            className="w-full h-10 px-4 rounded-xl glass-input text-sm"
                            placeholder="Enter welcome message..."
                        />
                    </div>

                    <div className="flex justify-end">
                        <button className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                            Save Settings
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

