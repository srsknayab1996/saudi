#!/usr/bin/env python3
"""
Flask Web Server for Saudi Cybersecurity Workforce Optimization System
Bridge between HTML interface and Python optimization backend
"""

from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import os
from workforce_optimizer import WorkforceOptimizer
from real_world_optimizer import RealWorldOptimizer

# For Vercel, we need to define the app as application
app = Flask(__name__)
application = app  # Vercel expects 'application'
CORS(app)  # Enable CORS for all routes

# Initialize optimizers
workforce_optimizer = None
real_world_optimizer = None

def initialize_optimizers():
    """Initialize optimization engines."""
    global workforce_optimizer, real_world_optimizer
    try:
        workforce_optimizer = WorkforceOptimizer()
        real_world_optimizer = RealWorldOptimizer()
        print("✅ Optimizers initialized successfully")
        return True
    except Exception as e:
        print(f"❌ Error initializing optimizers: {e}")
        return False

# Initialize optimizers when the app starts
initialize_optimizers()

@app.route('/')
def index():
    """Serve the main HTML page."""
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    """Serve static files (CSS, JS, etc.)."""
    return send_from_directory('.', filename)

@app.route('/api/optimization/real-world-strategies')
def get_real_world_strategies():
    """Get results from all 6 real-world optimization strategies."""
    try:
        if not real_world_optimizer:
            if not initialize_optimizers():
                return jsonify({'error': 'Failed to initialize optimizers'}), 500

        print("🔄 Running all real-world optimization strategies...")
        
        # Run all 6 real-world strategies
        strategies_results = {}
        
        # Strategy 1: Resource Minimization
        try:
            result = real_world_optimizer.optimize_resource_minimization() if real_world_optimizer else {}
            strategies_results['resource_minimization'] = format_optimization_result(result)
            print(f"✅ Resource Minimization: ${result.get('total_cost', 0):,}")
        except Exception as e:
            strategies_results['resource_minimization'] = {'status': 'error', 'error': str(e)}
            print(f"❌ Resource Minimization failed: {e}")

        # Strategy 2: Skill Utilization
        try:
            result = real_world_optimizer.optimize_skill_utilization() if real_world_optimizer else {}
            strategies_results['skill_utilization'] = format_optimization_result(result)
            print(f"✅ Skill Utilization: ${result.get('total_cost', 0):,}")
        except Exception as e:
            strategies_results['skill_utilization'] = {'status': 'error', 'error': str(e)}
            print(f"❌ Skill Utilization failed: {e}")

        # Strategy 3: Workload Balancing
        try:
            result = real_world_optimizer.optimize_workload_balancing() if real_world_optimizer else {}
            strategies_results['workload_balancing'] = format_optimization_result(result)
            print(f"✅ Workload Balancing: ${result.get('total_cost', 0):,}")
        except Exception as e:
            strategies_results['workload_balancing'] = {'status': 'error', 'error': str(e)}
            print(f"❌ Workload Balancing failed: {e}")

        # Strategy 4: Risk-Based Optimization
        try:
            result = real_world_optimizer.optimize_risk_based() if real_world_optimizer else {}
            strategies_results['risk_based'] = format_optimization_result(result)
            print(f"✅ Risk-Based: ${result.get('total_cost', 0):,}")
        except Exception as e:
            strategies_results['risk_based'] = {'status': 'error', 'error': str(e)}
            print(f"❌ Risk-Based failed: {e}")

        # Strategy 5: Time Optimization
        try:
            result = real_world_optimizer.optimize_time_to_compliance(90) if real_world_optimizer else {}
            strategies_results['time_optimization'] = format_optimization_result(result)
            print(f"✅ Time Optimization: ${result.get('total_cost', 0):,}")
        except Exception as e:
            strategies_results['time_optimization'] = {'status': 'error', 'error': str(e)}
            print(f"❌ Time Optimization failed: {e}")

        # Strategy 6: Compliance Coverage Optimization
        try:
            result = real_world_optimizer.optimize_compliance_coverage() if real_world_optimizer else {}
            strategies_results['compliance_coverage'] = format_optimization_result(result)
            print(f"✅ Compliance Coverage: ${result.get('total_cost', 0):,}")
        except Exception as e:
            strategies_results['compliance_coverage'] = {'status': 'error', 'error': str(e)}
            print(f"❌ Compliance Coverage failed: {e}")

        # Create comparison data
        comparison_data = []
        for strategy_name, result in strategies_results.items():
            if result.get('status') != 'error':
                comparison_data.append({
                    'strategy': strategy_name.replace('_', ' ').title(),
                    'total_cost': result.get('total_cost', 0),
                    'coverage_percentage': result.get('coverage_percentage', 0),
                    'role_count': result.get('role_count', 0),
                    'status': result.get('status', 'unknown')
                })

        response_data = {
            'status': 'success',
            'strategies': strategies_results,
            'comparison': comparison_data
        }

        print("✅ All real-world strategies completed")
        return jsonify(response_data)

    except Exception as e:
        print(f"❌ Error in real-world strategies: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/optimization/mathematical')
def get_mathematical_optimization():
    """Get results from mathematical optimization methods."""
    try:
        if not workforce_optimizer:
            if not initialize_optimizers():
                return jsonify({'error': 'Failed to initialize optimizers'}), 500

        print("🔄 Running mathematical optimization methods...")
        
        # Run mathematical optimization with different scenarios
        scenarios = {}
        
        # Conservative scenario
        try:
            pulp_result = workforce_optimizer.optimize_workforce_pulp(budget=800000, min_coverage=0.90) if workforce_optimizer else {}
            scipy_result = workforce_optimizer.optimize_workforce_scipy(budget=800000, min_coverage=0.90) if workforce_optimizer else {}
            greedy_result = workforce_optimizer.optimize_workforce_greedy(budget=800000, min_coverage=0.90) if workforce_optimizer else {}
            
            scenarios['conservative'] = {
                'budget': 800000,
                'min_coverage': 90,
                'results': {
                    'pulp': format_optimization_result(pulp_result),
                    'scipy': format_optimization_result(scipy_result),
                    'greedy': format_optimization_result(greedy_result)
                }
            }
        except Exception as e:
            scenarios['conservative'] = {'error': str(e)}
            print(f"❌ Conservative scenario failed: {e}")

        # Standard scenario
        try:
            pulp_result = workforce_optimizer.optimize_workforce_pulp(budget=1200000, min_coverage=0.95) if workforce_optimizer else {}
            scipy_result = workforce_optimizer.optimize_workforce_scipy(budget=1200000, min_coverage=0.95) if workforce_optimizer else {}
            greedy_result = workforce_optimizer.optimize_workforce_greedy(budget=1200000, min_coverage=0.95) if workforce_optimizer else {}
            
            scenarios['standard'] = {
                'budget': 1200000,
                'min_coverage': 95,
                'results': {
                    'pulp': format_optimization_result(pulp_result),
                    'scipy': format_optimization_result(scipy_result),
                    'greedy': format_optimization_result(greedy_result)
                }
            }
        except Exception as e:
            scenarios['standard'] = {'error': str(e)}
            print(f"❌ Standard scenario failed: {e}")

        # Comprehensive scenario
        try:
            pulp_result = workforce_optimizer.optimize_workforce_pulp(budget=1500000, min_coverage=1.0) if workforce_optimizer else {}
            scipy_result = workforce_optimizer.optimize_workforce_scipy(budget=1500000, min_coverage=1.0) if workforce_optimizer else {}
            greedy_result = workforce_optimizer.optimize_workforce_greedy(budget=1500000, min_coverage=1.0) if workforce_optimizer else {}
            
            scenarios['comprehensive'] = {
                'budget': 1500000,
                'min_coverage': 100,
                'results': {
                    'pulp': format_optimization_result(pulp_result),
                    'scipy': format_optimization_result(scipy_result),
                    'greedy': format_optimization_result(greedy_result)
                }
            }
        except Exception as e:
            scenarios['comprehensive'] = {'error': str(e)}
            print(f"❌ Comprehensive scenario failed: {e}")

        response_data = {
            'status': 'success',
            'scenarios': scenarios
        }

        print("✅ Mathematical optimization completed")
        return jsonify(response_data)

    except Exception as e:
        print(f"❌ Error in mathematical optimization: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/data/roles')
def get_roles_data():
    """Get SCyWF roles data."""
    try:
        if not workforce_optimizer:
            if not initialize_optimizers():
                return jsonify({'error': 'Failed to initialize optimizer'}), 500

        roles_data = []
        if workforce_optimizer and hasattr(workforce_optimizer, 'scywf_roles'):
            for _, role in workforce_optimizer.scywf_roles.iterrows():
                roles_data.append({
                    'id': role['id'],
                    'name': role['name'],
                    'level': role['level'],
                    'annual_cost': role['annual_cost'],
                    'skills': role['skills'],
                    'controls': role['controls'],
                    'experience_years': role.get('experience_years', 0)
                })

        return jsonify({
            'status': 'success',
            'roles': roles_data
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/data/controls')
def get_controls_data():
    """Get NCA-ECC controls data."""
    try:
        if not workforce_optimizer:
            if not initialize_optimizers():
                return jsonify({'error': 'Failed to initialize optimizer'}), 500

        controls_data = []
        if workforce_optimizer and hasattr(workforce_optimizer, 'nca_controls'):
            for _, control in workforce_optimizer.nca_controls.iterrows():
                controls_data.append({
                    'id': control['id'],
                    'name': control['name'],
                    'category': control['category'],
                    'priority': control['priority'],
                    'description': control.get('description', '')
                })

        return jsonify({
            'status': 'success',
            'controls': controls_data
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

def format_optimization_result(result):
    """Format optimization result for JSON serialization."""
    if not result:
        return {'status': 'error', 'error': 'No result returned'}
    
    # Helper function to convert numpy types to native Python types
    def convert_types(obj):
        if hasattr(obj, 'item'):  # numpy scalars
            return obj.item()
        elif isinstance(obj, (list, tuple)):
            return [convert_types(item) for item in obj]
        elif isinstance(obj, dict):
            return {key: convert_types(value) for key, value in obj.items()}
        else:
            return obj
    
    formatted = {
        'status': result.get('status', 'unknown'),
        'method': result.get('method', 'unknown'),
        'strategy': result.get('strategy', ''),
        'total_cost': convert_types(result.get('total_cost', 0)),
        'coverage_percentage': convert_types(result.get('coverage_percentage', 0)),
        'efficiency_score': convert_types(result.get('efficiency_score', 0)),
        'role_count': convert_types(result.get('role_count', 0))
    }
    
    # Format selected roles if available
    if 'selected_roles' in result and result['selected_roles']:
        roles = []
        for role in result['selected_roles']:
            if hasattr(role, 'to_dict'):
                # Pandas Series
                role_dict = role.to_dict()
                roles.append({
                    'id': role_dict.get('id', ''),
                    'name': role_dict.get('name', ''),
                    'cost': convert_types(role_dict.get('annual_cost', 0))
                })
            elif isinstance(role, dict):
                # Dictionary
                roles.append({
                    'id': role.get('id', ''),
                    'name': role.get('name', ''),
                    'cost': convert_types(role.get('annual_cost', role.get('cost', 0)))
                })
        formatted['selected_roles'] = roles
    
    # Add other fields if present
    for field in ['controls_covered', 'implementation_time_days', 'critical_coverage_percentage', 
                  'training_savings', 'balance_score', 'overlap_count']:
        if field in result:
            formatted[field] = convert_types(result[field])
    
    return formatted

# For Vercel, we need this block
if __name__ == '__main__':
    print("🚀 Starting Saudi Cybersecurity Workforce Optimization Web Server...")
    print("📍 URL: http://localhost:5000")
    print("🔗 API Endpoints:")
    print("   - GET / : Main web interface")
    print("   - GET /api/optimization/real-world-strategies : Run real-world strategies")
    print("   - GET /api/optimization/mathematical : Run mathematical optimization")
    print("   - GET /api/data/roles : Get roles data")
    print("   - GET /api/data/controls : Get controls data")
    
    # Run the Flask app
    app.run(debug=True, host='0.0.0.0', port=5000)