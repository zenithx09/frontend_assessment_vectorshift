import { usePipelineStore } from '../../store';
import { useShallow } from 'zustand/react/shallow';
import { useState } from 'react';
import './Submit.css';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = usePipelineStore(useShallow(selector));
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async () => {
        setIsLoading(true);
        setResult(null);

        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();
            setResult({ success: true, data });

        } catch (error) {
            console.error('Failed to submit pipeline:', error);
            setResult({
                success: false,
                error: error.message
            });
        } finally {
            setIsLoading(false);
        }
    };

    const closeModal = () => {
        setResult(null);
    };

    return (
        <>
            <div className="submit-section">
                <button
                    type="button"
                    className="submit-button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? '⏳ Analyzing...' : '🚀 Run Pipeline'}
                </button>
            </div>

            {result && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        {result.success ? (
                            <>
                                <div className="modal-header success">
                                    <span className="modal-icon">🔍</span>
                                    <h2>Pipeline Analysis</h2>
                                </div>
                                <div className="modal-body">
                                    <div className="result-grid">
                                        <div className="result-item">
                                            <span className="result-icon">📦</span>
                                            <span className="result-label">Nodes</span>
                                            <span className="result-value">{result.data.num_nodes}</span>
                                        </div>
                                        <div className="result-item">
                                            <span className="result-icon">🔗</span>
                                            <span className="result-label">Edges</span>
                                            <span className="result-value">{result.data.num_edges}</span>
                                        </div>
                                        <div className="result-item full-width">
                                            <span className="result-icon">📊</span>
                                            <span className="result-label">Is Valid DAG</span>
                                            <span className={`result-value ${result.data.is_dag ? 'success' : 'warning'}`}>
                                                {result.data.is_dag ? '✅ Yes' : '⚠️ No (Contains Cycles)'}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="result-message">
                                        {result.data.is_dag
                                            ? 'Your pipeline is valid and ready to execute!'
                                            : 'Warning: Your pipeline contains cycles and may not execute correctly.'}
                                    </p>
                                </div>
                                <div className="modal-footer">
                                    <button className="modal-button" onClick={closeModal}>
                                        Got it!
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="modal-header error">
                                    <span className="modal-icon">❌</span>
                                    <h2>Error</h2>
                                </div>
                                <div className="modal-body">
                                    <p className="error-message">{result.error}</p>
                                    <p className="error-hint">
                                        Make sure the backend server is running on http://localhost:8000
                                    </p>
                                </div>
                                <div className="modal-footer">
                                    <button className="modal-button" onClick={closeModal}>
                                        Close
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};
