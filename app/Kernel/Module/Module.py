from fastapi import FastAPI, APIRouter

class Module:
    def __init__(self, app):
        self.app = app
    
    def get_app(self):
        if type(self.app) is not FastAPI:
            return TypeError('argument must be type of FastAPI')
        return self.app
    
    