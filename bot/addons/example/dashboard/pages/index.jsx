import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ExampleAddonPage() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await axios.get('/api/addons/exampleaddon/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="px-4 lg:px-6 space-y-6">
            <div className="glass-card p-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white text-2xl">
                        🧪
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-foreground">Example Addon</h1>
                        <p className="text-sm text-muted-foreground">
                            This is an example dashboard page from an addon
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="glass-subtle rounded-xl p-4">
                        <div className="text-2xl mb-2">📊</div>
                        <h3 className="text-sm font-medium text-foreground">API Status</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                            {loading ? 'Loading...' : stats ? 'Connected' : 'Error'}
                        </p>
                    </div>
                    
                    <div className="glass-subtle rounded-xl p-4">
                        <div className="text-2xl mb-2">⏰</div>
                        <h3 className="text-sm font-medium text-foreground">Last Update</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats?.timestamp ? new Date(stats.timestamp).toLocaleTimeString() : '-'}
                        </p>
                    </div>
                    
                    <div className="glass-subtle rounded-xl p-4">
                        <div className="text-2xl mb-2">💬</div>
                        <h3 className="text-sm font-medium text-foreground">Message</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                            {stats?.message || 'No message'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="glass-card p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">How This Works</h2>
                <div className="space-y-3 text-sm text-muted-foreground">
                    <p>
                        This page is loaded dynamically from the addon's dashboard folder. 
                        Addons can register their own pages, navigation items, and API routes.
                    </p>
                    <p>
                        Check out the addon structure at: <code className="px-2 py-1 rounded bg-secondary/50 text-xs">addons/example/</code>
                    </p>
                </div>
            </div>
        </div>
    );
}

