from typing import Dict, Any

class UserMemory:
    def __init__(self):
        self.user_preferences: Dict[str, Dict[str, Any]] = {}
    
    def set_preference(self, user_id: str, key: str, value: Any):
        """Set a user preference"""
        if user_id not in self.user_preferences:
            self.user_preferences[user_id] = {}
        self.user_preferences[user_id][key] = value
    
    def get_preference(self, user_id: str, key: str, default: Any = None) -> Any:
        """Get a user preference"""
        return self.user_preferences.get(user_id, {}).get(key, default)
    
    def get_all_preferences(self, user_id: str) -> Dict[str, Any]:
        """Get all preferences for a user"""
        return self.user_preferences.get(user_id, {})