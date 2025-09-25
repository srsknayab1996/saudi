#!/usr/bin/env python3
"""
NCA-ECC Workforce Optimization System
=====================================

A comprehensive Python implementation for optimizing cybersecurity workforce allocation
to achieve compliance with NCA Essential Cybersecurity Controls using the Saudi 
Cybersecurity Workforce Framework.

Author: Lucky
Version: 1.0
Dependencies: PuLP, SciPy, NumPy, Pandas, matplotlib, seaborn
"""

import numpy as np
import pandas as pd
import pulp
from scipy.optimize import linprog, minimize
import matplotlib.pyplot as plt
import seaborn as sns
from typing import Dict, List, Tuple, Optional, Union
import json
import warnings
warnings.filterwarnings('ignore')

class WorkforceOptimizer:
    """
    Main class for cybersecurity workforce optimization and NCA-ECC compliance analysis.
    
    This class implements multiple optimization algorithms including:
    - Linear Programming with PuLP
    - Integer Programming 
    - Multi-objective optimization
    - Real-world optimization strategies
    - Gap analysis and recommendations
    
    Supported Real-World Optimization Strategies:
    1. Resource Optimization - Minimize number of roles/employees
    2. Skill Utilization - Maximize use of existing employee skills
    3. Workload Balancing - Distribute ECC responsibilities evenly
    4. Risk-Based Optimization - Prioritize by risk criticality
    5. Time Optimization - Optimize for compliance speed
    6. Compliance Coverage - Ensure 100% coverage with minimal overlap
    """
    
    def __init__(self):
        """Initialize the workforce optimizer with NCA-ECC controls and SCyWF roles."""
        self.nca_controls = self._load_nca_controls()
        self.scywf_roles = self._load_scywf_roles()
        self.mapping_matrix = self._create_mapping_matrix()
        self.optimization_results = None
        
        # Set up visualization style
        plt.style.use('seaborn-v0_8')
        sns.set_palette("husl")
        
        print("✅ Workforce Optimizer initialized successfully!")
        print(f"📊 Loaded {len(self.nca_controls)} NCA-ECC controls")
        print(f"👥 Loaded {len(self.scywf_roles)} SCyWF roles")
        
    def _load_nca_controls(self) -> pd.DataFrame:
        """Load NCA Essential Cybersecurity Controls data."""
        controls_data = [
            {'id': 'ECC-01', 'name': 'Asset Management', 'category': 'Governance', 
             'priority': 'High', 'complexity': 3, 'priority_weight': 2.0},
            {'id': 'ECC-02', 'name': 'Data Protection', 'category': 'Data Security', 
             'priority': 'Critical', 'complexity': 4, 'priority_weight': 3.0},
            {'id': 'ECC-03', 'name': 'System Security Architecture', 'category': 'Technology', 
             'priority': 'High', 'complexity': 5, 'priority_weight': 2.0},
            {'id': 'ECC-04', 'name': 'Identity and Access Management', 'category': 'Access Control', 
             'priority': 'Critical', 'complexity': 4, 'priority_weight': 3.0},
            {'id': 'ECC-05', 'name': 'Threat and Vulnerability Management', 'category': 'Risk Management', 
             'priority': 'High', 'complexity': 4, 'priority_weight': 2.0},
            {'id': 'ECC-06', 'name': 'Situational Awareness', 'category': 'Monitoring', 
             'priority': 'Medium', 'complexity': 3, 'priority_weight': 1.0},
            {'id': 'ECC-07', 'name': 'Event Logging and Monitoring', 'category': 'Monitoring', 
             'priority': 'High', 'complexity': 3, 'priority_weight': 2.0},
            {'id': 'ECC-08', 'name': 'Incident Response', 'category': 'Response', 
             'priority': 'Critical', 'complexity': 4, 'priority_weight': 3.0},
            {'id': 'ECC-09', 'name': 'Business Continuity', 'category': 'Continuity', 
             'priority': 'High', 'complexity': 3, 'priority_weight': 2.0},
            {'id': 'ECC-10', 'name': 'Network Security', 'category': 'Technology', 
             'priority': 'High', 'complexity': 4, 'priority_weight': 2.0},
            {'id': 'ECC-11', 'name': 'Cybersecurity Assessment', 'category': 'Assessment', 
             'priority': 'Medium', 'complexity': 3, 'priority_weight': 1.0},
            {'id': 'ECC-12', 'name': 'Third-party Cybersecurity', 'category': 'Governance', 
             'priority': 'Medium', 'complexity': 2, 'priority_weight': 1.0}
        ]
        return pd.DataFrame(controls_data)
    
    def _load_scywf_roles(self) -> pd.DataFrame:
        """Load Saudi Cybersecurity Workforce Framework roles data."""
        roles_data = [
            {
                'id': 'CISO', 'name': 'Chief Information Security Officer', 'level': 'Executive',
                'annual_cost': 450000, 'skills': ['Leadership', 'Risk Management', 'Governance', 'Strategy'],
                'controls': ['ECC-01', 'ECC-02', 'ECC-08', 'ECC-09'], 'experience_years': 15
            },
            {
                'id': 'SEC-ARCH', 'name': 'Security Architect', 'level': 'Senior',
                'annual_cost': 280000, 'skills': ['System Design', 'Security Architecture', 'Risk Assessment'],
                'controls': ['ECC-03', 'ECC-04', 'ECC-10'], 'experience_years': 10
            },
            {
                'id': 'SOC-MGR', 'name': 'SOC Manager', 'level': 'Senior',
                'annual_cost': 220000, 'skills': ['Team Management', 'Incident Response', 'Monitoring'],
                'controls': ['ECC-06', 'ECC-07', 'ECC-08'], 'experience_years': 8
            },
            {
                'id': 'SEC-ANALYST', 'name': 'Security Analyst', 'level': 'Mid',
                'annual_cost': 120000, 'skills': ['Threat Analysis', 'Monitoring', 'Investigation'],
                'controls': ['ECC-05', 'ECC-06', 'ECC-07'], 'experience_years': 5
            },
            {
                'id': 'DATA-PROT', 'name': 'Data Protection Officer', 'level': 'Senior',
                'annual_cost': 200000, 'skills': ['Data Privacy', 'Compliance', 'Risk Management'],
                'controls': ['ECC-02', 'ECC-11'], 'experience_years': 7
            },
            {
                'id': 'VULN-MGR', 'name': 'Vulnerability Manager', 'level': 'Mid',
                'annual_cost': 140000, 'skills': ['Vulnerability Assessment', 'Risk Analysis', 'Remediation'],
                'controls': ['ECC-05', 'ECC-11'], 'experience_years': 6
            },
            {
                'id': 'NET-SEC', 'name': 'Network Security Engineer', 'level': 'Mid',
                'annual_cost': 130000, 'skills': ['Network Security', 'Firewall Management', 'Intrusion Detection'],
                'controls': ['ECC-10', 'ECC-07'], 'experience_years': 5
            },
            {
                'id': 'COMPLIANCE', 'name': 'Compliance Officer', 'level': 'Senior',
                'annual_cost': 180000, 'skills': ['Regulatory Compliance', 'Audit', 'Documentation'],
                'controls': ['ECC-11', 'ECC-12'], 'experience_years': 8
            },
            {
                'id': 'INCIDENT-RESP', 'name': 'Incident Response Specialist', 'level': 'Mid',
                'annual_cost': 150000, 'skills': ['Incident Handling', 'Forensics', 'Recovery'],
                'controls': ['ECC-08', 'ECC-09'], 'experience_years': 6
            },
            {
                'id': 'RISK-ANALYST', 'name': 'Risk Analyst', 'level': 'Mid',
                'annual_cost': 110000, 'skills': ['Risk Assessment', 'Business Analysis', 'Reporting'],
                'controls': ['ECC-01', 'ECC-05'], 'experience_years': 4
            }
        ]
        return pd.DataFrame(roles_data)
    
    def _create_mapping_matrix(self) -> np.ndarray:
        """Create role-to-control mapping matrix."""
        matrix = np.zeros((len(self.scywf_roles), len(self.nca_controls)))
        
        roles_list = list(self.scywf_roles.iterrows())
        controls_list = list(self.nca_controls.iterrows())
        
        for i in range(len(roles_list)):
            _, role = roles_list[i]
            for j in range(len(controls_list)):
                _, control = controls_list[j]
                if control['id'] in role['controls']:
                    matrix[i, j] = 1
                    
        return matrix
    
    def optimize_workforce_pulp(self, budget: float, min_coverage: float = 0.95, 
                               weights: Optional[Dict[str, float]] = None) -> Dict:
        """
        Optimize workforce allocation using PuLP Linear Programming.
        
        Args:
            budget: Maximum budget constraint
            min_coverage: Minimum coverage requirement (0.0 to 1.0)
            weights: Optimization weights for cost, coverage, efficiency
            
        Returns:
            Dictionary containing optimization results
        """
        if weights is None:
            weights = {'cost': 0.3, 'coverage': 0.5, 'efficiency': 0.2}
        
        print("🔄 Running PuLP Linear Programming optimization...")
        
        # Create the problem
        prob = pulp.LpProblem("Workforce_Optimization", pulp.LpMaximize)
        
        # Decision variables - binary for each role
        n_roles = len(self.scywf_roles)
        n_controls = len(self.nca_controls)
        
        # Role selection variables
        role_vars = []
        for i in range(n_roles):
            var = pulp.LpVariable(f"role_{i}", cat='Binary')
            role_vars.append(var)
        
        # Calculate metrics for objective function
        costs = self.scywf_roles['annual_cost'].values.astype(float)
        max_cost = float(np.sum(costs))
        
        # Objective function - multi-objective
        cost_term = weights['cost'] * (1 - pulp.lpSum([role_vars[i] * costs[i] for i in range(n_roles)]) / max_cost)
        
        # Coverage term
        controls_covered = []
        for j in range(n_controls):
            control_covered = pulp.lpSum([role_vars[i] * self.mapping_matrix[i, j] for i in range(n_roles)])
            controls_covered.append(pulp.LpVariable(f"control_{j}_covered", cat='Binary'))
            # If any role covers the control, then it's covered
            prob += controls_covered[j] <= control_covered
            prob += controls_covered[j] >= control_covered / n_roles  # Ensure binary behavior
        
        coverage_term = weights['coverage'] * pulp.lpSum(controls_covered) / n_controls
        
        # Efficiency term (simplified)
        efficiency_scores = []
        for i in range(n_roles):
            controls_by_role = np.sum(self.mapping_matrix[i, :])
            if costs[i] > 0:
                efficiency_scores.append(controls_by_role / costs[i] * 100000)
            else:
                efficiency_scores.append(0)
        
        max_efficiency = max(efficiency_scores) if efficiency_scores else 1
        efficiency_term = weights['efficiency'] * pulp.lpSum([
            role_vars[i] * efficiency_scores[i] for i in range(n_roles)
        ]) / (max_efficiency * n_roles)
        
        # Set objective
        prob += cost_term + coverage_term + efficiency_term
        
        # Constraints
        # Budget constraint
        prob += pulp.lpSum([role_vars[i] * costs[i] for i in range(n_roles)]) <= budget
        
        # Minimum coverage constraint
        prob += pulp.lpSum(controls_covered) >= min_coverage * n_controls
        
        # Critical controls must be covered
        critical_controls = self.nca_controls[self.nca_controls['priority'] == 'Critical'].index
        for j in critical_controls:
            prob += pulp.lpSum([role_vars[i] * self.mapping_matrix[i, j] for i in range(n_roles)]) >= 1
        
        # Solve the problem
        prob.solve(pulp.PULP_CBC_CMD(msg=False))
        
        # Extract results
        if prob.status == pulp.LpStatusOptimal:
            selected_roles = []
            total_cost = 0
            covered_controls = set()
            
            for i in range(n_roles):
                if role_vars[i].varValue == 1:
                    role_info = self.scywf_roles.iloc[i].copy()
                    selected_roles.append(role_info)
                    total_cost += role_info['annual_cost']
                    
                    # Add covered controls
                    for j in range(n_controls):
                        if self.mapping_matrix[i, j] == 1:
                            covered_controls.add(self.nca_controls.iloc[j]['id'])
            
            coverage_achieved = len(covered_controls) / n_controls
            efficiency = len(covered_controls) / total_cost * 100000 if total_cost > 0 else 0
            
            result = {
                'status': 'optimal',
                'method': 'PuLP Linear Programming',
                'selected_roles': selected_roles,
                'total_cost': total_cost,
                'coverage_percentage': coverage_achieved * 100,
                'controls_covered': list(covered_controls),
                'efficiency_score': efficiency,
                'objective_value': pulp.value(prob.objective),
                'role_count': len(selected_roles)
            }
            
            print(f"✅ Optimization successful!")
            print(f"💰 Total cost: ${total_cost:,.0f}")
            print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
            print(f"⚡ Efficiency: {efficiency:.2f}")
            
            return result
        else:
            print("❌ No optimal solution found")
            return {'status': 'infeasible', 'method': 'PuLP Linear Programming'}
    
    def optimize_workforce_scipy(self, budget: float, min_coverage: float = 0.95,
                                weights: Optional[Dict[str, float]] = None, method: str = 'differential_evolution') -> Dict:
        """
        Optimize workforce allocation using SciPy optimization algorithms.
        
        Args:
            budget: Maximum budget constraint
            min_coverage: Minimum coverage requirement
            weights: Optimization weights
            method: SciPy optimization method ('differential_evolution', 'dual_annealing', etc.)
            
        Returns:
            Dictionary containing optimization results
        """
        if weights is None:
            weights = {'cost': 0.3, 'coverage': 0.5, 'efficiency': 0.2}
        
        print(f"🔄 Running SciPy {method} optimization...")
        
        n_roles = len(self.scywf_roles)
        costs = self.scywf_roles['annual_cost'].values
        
        def objective(x):
            """Objective function to maximize (return negative for minimization)."""
            # Convert continuous variables to binary (threshold at 0.5)
            binary_x = (x > 0.5).astype(int)
            
            # Calculate cost
            total_cost = np.sum(binary_x * costs)
            if total_cost > budget:
                return 1e6  # Heavy penalty for budget violation
            
            # Calculate coverage
            covered_controls = np.sum(np.any(self.mapping_matrix[binary_x == 1, :], axis=0))
            coverage = covered_controls / len(self.nca_controls)
            
            if coverage < min_coverage:
                return 1e6  # Heavy penalty for insufficient coverage
            
            # Calculate efficiency
            efficiency = covered_controls / total_cost * 100000 if total_cost > 0 else 0
            
            # Multi-objective score (negative because we're minimizing)
            cost_score = weights['cost'] * (1 - total_cost / budget)
            coverage_score = weights['coverage'] * coverage
            efficiency_score = weights['efficiency'] * min(efficiency / 10, 1)
            
            return -(cost_score + coverage_score + efficiency_score)
        
        # Bounds for each variable (0 to 1 for continuous relaxation)
        bounds = [(0, 1) for _ in range(n_roles)]
        
        # Optimize
        if method == 'differential_evolution':
            from scipy.optimize import differential_evolution
            result = differential_evolution(objective, bounds, maxiter=100)
        elif method == 'dual_annealing':
            from scipy.optimize import dual_annealing
            result = dual_annealing(objective, bounds, maxiter=100)
        else:
            # Default to minimize with L-BFGS-B
            x0 = np.random.rand(n_roles)
            result = minimize(objective, x0, bounds=bounds, method='L-BFGS-B')
        
        if result.success:
            # Convert to binary solution
            binary_solution = (result.x > 0.5).astype(int)
            
            # Extract results
            selected_roles = []
            total_cost = 0
            covered_controls = set()
            
            for i in range(n_roles):
                if binary_solution[i] == 1:
                    role_info = self.scywf_roles.iloc[i].copy()
                    selected_roles.append(role_info)
                    total_cost += role_info['annual_cost']
                    
                    # Add covered controls
                    for j in range(len(self.nca_controls)):
                        if self.mapping_matrix[i, j] == 1:
                            covered_controls.add(self.nca_controls.iloc[j]['id'])
            
            coverage_achieved = len(covered_controls) / len(self.nca_controls)
            efficiency = len(covered_controls) / total_cost * 100000 if total_cost > 0 else 0
            
            scipy_result = {
                'status': 'optimal',
                'method': f'SciPy {method}',
                'selected_roles': selected_roles,
                'total_cost': total_cost,
                'coverage_percentage': coverage_achieved * 100,
                'controls_covered': list(covered_controls),
                'efficiency_score': efficiency,
                'objective_value': -result.fun,
                'role_count': len(selected_roles),
                'scipy_result': result
            }
            
            print(f"✅ SciPy optimization successful!")
            print(f"💰 Total cost: ${total_cost:,.0f}")
            print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
            print(f"⚡ Efficiency: {efficiency:.2f}")
            
            return scipy_result
        else:
            print("❌ SciPy optimization failed")
            return {'status': 'failed', 'method': f'SciPy {method}'}
    
    def compare_optimization_methods(self, budget: float, min_coverage: float = 0.95,
                                   weights: Optional[Dict[str, float]] = None) -> pd.DataFrame:
        """
        Compare different optimization methods and return performance comparison.
        
        Args:
            budget: Maximum budget constraint
            min_coverage: Minimum coverage requirement
            weights: Optimization weights
            
        Returns:
            DataFrame with comparison results
        """
        if weights is None:
            weights = {'cost': 0.3, 'coverage': 0.5, 'efficiency': 0.2}
        
        print("🔄 Comparing optimization methods...")
        
        methods = [
            ('PuLP LP', self.optimize_workforce_pulp),
            ('SciPy DE', lambda b, mc, w: self.optimize_workforce_scipy(b, mc, w, 'differential_evolution')),
            ('SciPy DA', lambda b, mc, w: self.optimize_workforce_scipy(b, mc, w, 'dual_annealing')),
            ('Greedy', self.optimize_workforce_greedy)
        ]
        
        comparison_results = []
        
        for method_name, method_func in methods:
            try:
                import time
                start_time = time.time()
                result = method_func(budget, min_coverage, weights)
                execution_time = time.time() - start_time
                
                if result['status'] in ['optimal', 'good']:
                    comparison_results.append({
                        'Method': method_name,
                        'Status': result['status'],
                        'Total Cost': result['total_cost'],
                        'Coverage (%)': result['coverage_percentage'],
                        'Efficiency': result['efficiency_score'],
                        'Role Count': result['role_count'],
                        'Execution Time (s)': execution_time,
                        'Objective Value': result.get('objective_value', 0)
                    })
                else:
                    comparison_results.append({
                        'Method': method_name,
                        'Status': result['status'],
                        'Total Cost': 0,
                        'Coverage (%)': 0,
                        'Efficiency': 0,
                        'Role Count': 0,
                        'Execution Time (s)': execution_time,
                        'Objective Value': 0
                    })
            except Exception as e:
                print(f"⚠️ {method_name} failed: {str(e)}")
                comparison_results.append({
                    'Method': method_name,
                    'Status': 'error',
                    'Total Cost': 0,
                    'Coverage (%)': 0,
                    'Efficiency': 0,
                    'Role Count': 0,
                    'Execution Time (s)': 0,
                    'Objective Value': 0
                })
        
        return pd.DataFrame(comparison_results)
    
    def optimize_workforce_greedy(self, budget: float, min_coverage: float = 0.95,
                                weights: Optional[Dict[str, float]] = None) -> Dict:
        """
        Greedy optimization algorithm for comparison purposes.
        
        Args:
            budget: Maximum budget constraint
            min_coverage: Minimum coverage requirement
            weights: Optimization weights (for consistency)
            
        Returns:
            Dictionary containing optimization results
        """
        if weights is None:
            weights = {'cost': 0.3, 'coverage': 0.5, 'efficiency': 0.2}
        
        print("🔄 Running Greedy optimization...")
        
        # Calculate efficiency scores
        role_efficiency = []
        for i, role in self.scywf_roles.iterrows():
            controls_covered = len(role['controls'])
            efficiency = controls_covered / role['annual_cost'] * 100000
            role_efficiency.append((i, efficiency, role))
        
        # Sort by efficiency (descending)
        role_efficiency.sort(key=lambda x: x[1], reverse=True)
        
        selected_roles = []
        total_cost = 0
        covered_controls = set()
        
        # Greedy selection
        for role_idx, efficiency, role in role_efficiency:
            if total_cost + role['annual_cost'] <= budget:
                # Check if this role adds new control coverage
                new_controls = set(role['controls']) - covered_controls
                if new_controls or len(covered_controls) < min_coverage * len(self.nca_controls):
                    selected_roles.append(role)
                    total_cost += role['annual_cost']
                    covered_controls.update(role['controls'])
                    
                    # Check if we've met minimum coverage
                    coverage = len(covered_controls) / len(self.nca_controls)
                    if coverage >= min_coverage:
                        break
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        efficiency_score = len(covered_controls) / total_cost * 100000 if total_cost > 0 else 0
        
        result = {
            'status': 'good' if coverage_achieved >= min_coverage else 'suboptimal',
            'method': 'Greedy Algorithm',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'controls_covered': list(covered_controls),
            'efficiency_score': efficiency_score,
            'role_count': len(selected_roles)
        }
        
        print(f"✅ Greedy optimization completed!")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
        print(f"⚡ Efficiency: {efficiency_score:.2f}")
        
        return result