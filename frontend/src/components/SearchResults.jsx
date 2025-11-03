import React from 'react';
import styles from './SearchResults.module.css';
import { Link } from 'react-router-dom';

const SearchResults = ({ results, loading, error, onClose }) => {
    if (!results && !loading && !error) return null;

    return (
        <div className={styles.searchResults}>
            {loading && (
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <span>Searching...</span>
                </div>
            )}

            {error && (
                <div className={styles.error}>
                    {error}
                </div>
            )}

            {results && (
                <>
                    {results.users?.length > 0 && (
                        <div className={styles.section}>
                            <h3 className={styles.sectionTitle}>People</h3>
                            {results.users.map(user => (
                                <Link 
                                    key={user._id} 
                                    to={`/users/${user._id}`}
                                    className={styles.item}
                                    onClick={onClose}
                                >
                                    <div className={styles.avatar}>
                                        {user.name.charAt(0)}
                                    </div>
                                    <div className={styles.details}>
                                        <div className={styles.name}>{user.name}</div>
                                        <div className={styles.subtitle}>{user.department}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {results.tasks?.length > 0 && (
                        <div className={styles.section}>
                            <h3 className={styles.sectionTitle}>Tasks</h3>
                            {results.tasks.map(task => (
                                <Link 
                                    key={task._id} 
                                    to={`/tasks/${task._id}`}
                                    className={styles.item}
                                    onClick={onClose}
                                >
                                    <div className={`${styles.status} ${styles[task.status.toLowerCase()]}`} />
                                    <div className={styles.details}>
                                        <div className={styles.name}>{task.title}</div>
                                        <div className={styles.subtitle}>Due: {new Date(task.dueDate).toLocaleDateString()}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {(!results?.users?.length && !results?.tasks?.length) && (
                        <div className={styles.noResults}>
                            No results found
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default SearchResults;