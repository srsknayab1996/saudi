#!/usr/bin/env python3
"""
Simple API test script to verify the Flask application works correctly.
This can be used to test the API endpoints locally or on Vercel.
"""

import requests
import json

def test_api_endpoints(base_url="http://localhost:5000"):
    """Test all API endpoints."""
    print(f"Testing API endpoints at {base_url}")
    
    # Test main endpoint
    try:
        response = requests.get(f"{base_url}/")
        print(f"Main endpoint: {response.status_code}")
    except Exception as e:
        print(f"Main endpoint error: {e}")
    
    # Test roles data endpoint
    try:
        response = requests.get(f"{base_url}/api/data/roles")
        print(f"Roles data endpoint: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Found {len(data.get('roles', []))} roles")
    except Exception as e:
        print(f"Roles data endpoint error: {e}")
    
    # Test controls data endpoint
    try:
        response = requests.get(f"{base_url}/api/data/controls")
        print(f"Controls data endpoint: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Found {len(data.get('controls', []))} controls")
    except Exception as e:
        print(f"Controls data endpoint error: {e}")
    
    # Test mathematical optimization endpoint
    try:
        response = requests.get(f"{base_url}/api/optimization/mathematical")
        print(f"Mathematical optimization endpoint: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Mathematical optimization status: {data.get('status', 'unknown')}")
    except Exception as e:
        print(f"Mathematical optimization endpoint error: {e}")
    
    # Test real-world strategies endpoint
    try:
        response = requests.get(f"{base_url}/api/optimization/real-world-strategies")
        print(f"Real-world strategies endpoint: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"  Real-world strategies status: {data.get('status', 'unknown')}")
    except Exception as e:
        print(f"Real-world strategies endpoint error: {e}")

if __name__ == "__main__":
    test_api_endpoints()