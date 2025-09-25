#!/usr/bin/env python3
"""
Real-World Workforce Optimization Strategies
============================================

Implementation of practical optimization approaches that companies actually use
in real-world scenarios for NCA-ECC compliance workforce planning.

Author: Lucky
Version: 1.0
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Optional
from workforce_optimizer import WorkforceOptimizer

class RealWorldOptimizer(WorkforceOptimizer):
    """
    Extended optimizer with real-world strategies that companies actually use.
    
    Implements six practical optimization approaches:
    1. Resource Optimization - Minimize number of roles/employees
    2. Skill Utilization - Use existing employee skills instead of hiring
    3. Workload Balancing - Distribute ECC responsibilities evenly
    4. Risk-Based Optimization - Prioritize by risk criticality
    5. Time Optimization - Optimize for compliance speed
    6. Compliance Coverage - Ensure 100% coverage with minimal overlap
    """
    
    def __init__(self):
        super().__init__()
        # Risk scores for NCA-ECC controls (based on industry impact)
        self.control_risk_scores = {
            'ECC-02': 95,  # Data Protection - Critical
            'ECC-04': 90,  # Identity and Access Management - Critical
            'ECC-08': 85,  # Incident Response - Critical
            'ECC-01': 80,  # Asset Management - High
            'ECC-03': 75,  # System Security Architecture - High
            'ECC-05': 75,  # Threat and Vulnerability Management - High
            'ECC-07': 70,  # Event Logging and Monitoring - High
            'ECC-09': 70,  # Business Continuity - High
            'ECC-10': 70,  # Network Security - High
            'ECC-06': 60,  # Situational Awareness - Medium
            'ECC-11': 50,  # Cybersecurity Assessment - Medium
            'ECC-12': 40   # Third-party Cybersecurity - Medium
        }
    
    def optimize_resource_minimization(self, min_coverage: float = 0.95) -> Dict:
        """
        Strategy 1: Resource Optimization
        Minimize number of roles while maintaining coverage.
        
        Real-world example: Instead of 10 specialists, use 5 multi-skilled roles.
        """
        print("🔄 Running Resource Minimization optimization...")
        print("💡 Strategy: Minimize headcount while maintaining compliance")
        
        # Calculate role coverage efficiency (controls per role)
        role_coverage = []
        for i, role in self.scywf_roles.iterrows():
            controls_covered = len(role['controls'])
            role_coverage.append((i, controls_covered, role))
        
        # Sort by coverage (descending) - prefer roles that cover more controls
        role_coverage.sort(key=lambda x: x[1], reverse=True)
        
        selected_roles = []
        covered_controls = set()
        total_cost = 0
        
        # Greedy selection prioritizing coverage per role
        for role_idx, coverage_count, role in role_coverage:
            new_controls = set(role['controls']) - covered_controls
            if new_controls:  # Only add if it brings new coverage
                selected_roles.append(role)
                covered_controls.update(role['controls'])
                total_cost += role['annual_cost']
                
                # Check if we've achieved minimum coverage
                current_coverage = len(covered_controls) / len(self.nca_controls)
                if current_coverage >= min_coverage:
                    break
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        
        result = {
            'status': 'optimal' if coverage_achieved >= min_coverage else 'suboptimal',
            'method': 'Resource Minimization',
            'strategy': 'Minimize number of roles/employees',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'controls_covered': list(covered_controls),
            'role_count': len(selected_roles),
            'efficiency_score': len(covered_controls) / len(selected_roles) if selected_roles else 0,
            'savings_vs_full_team': self._calculate_savings(selected_roles)
        }
        
        print(f"✅ Resource optimization completed!")
        print(f"👥 Team size: {len(selected_roles)} roles (vs {len(self.scywf_roles)} full team)")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
        
        return result
    
    def optimize_skill_utilization(self, existing_skills: Optional[Dict] = None) -> Dict:
        """
        Strategy 2: Skill Utilization Optimization
        Use existing employee skills instead of hiring new staff.
        
        Real-world example: Train Security Analyst to handle risk assessment,
        covering two ECC requirements with one person.
        """
        print("🔄 Running Skill Utilization optimization...")
        print("💡 Strategy: Maximize use of existing employee skills")
        
        # Default existing skills (can be customized per organization)
        if existing_skills is None:
            existing_skills = {
                'Security Monitoring': ['SEC-ANALYST', 'SOC-MGR'],
                'Risk Management': ['CISO', 'RISK-ANALYST'],
                'Compliance': ['COMPLIANCE', 'DATA-PROT'],
                'Technical Security': ['SEC-ARCH', 'NET-SEC'],
                'Incident Response': ['INCIDENT-RESP', 'SOC-MGR']
            }
        
        # Calculate skill overlap and training potential
        role_priorities = []
        for i, role in self.scywf_roles.iterrows():
            training_potential = 0
            base_cost = role['annual_cost']
            
            # Check if role skills overlap with existing capabilities
            for skill_area, capable_roles in existing_skills.items():
                if role['id'] in capable_roles:
                    training_potential += 1
            
            # Prioritize roles with high training potential (lower effective cost)
            training_discount = min(training_potential * 0.15, 0.4)  # Max 40% discount
            effective_cost = base_cost * (1 - training_discount)
            efficiency = len(role['controls']) / effective_cost * 100000
            
            role_priorities.append((i, efficiency, role, effective_cost, training_discount))
        
        # Sort by efficiency (considering training potential)
        role_priorities.sort(key=lambda x: x[1], reverse=True)
        
        selected_roles = []
        covered_controls = set()
        total_cost = 0
        total_savings = 0
        
        for role_idx, efficiency, role, effective_cost, discount in role_priorities:
            new_controls = set(role['controls']) - covered_controls
            if new_controls:
                selected_roles.append(role)
                covered_controls.update(role['controls'])
                total_cost += effective_cost
                total_savings += role['annual_cost'] * discount
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        
        result = {
            'status': 'optimal',
            'method': 'Skill Utilization Optimization',
            'strategy': 'Use existing skills instead of hiring',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'controls_covered': list(covered_controls),
            'role_count': len(selected_roles),
            'training_savings': total_savings,
            'original_cost': sum(role['annual_cost'] for role in selected_roles)
        }
        
        print(f"✅ Skill utilization optimization completed!")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"💡 Training savings: ${total_savings:,.0f}")
        print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
        
        return result
    
    def optimize_workload_balancing(self, max_workload_per_role: int = 3) -> Dict:
        """
        Strategy 3: Workload Balancing
        Distribute ECC responsibilities evenly to prevent overload.
        
        Real-world example: Split compliance documentation across IT, legal, 
        and HR roles instead of overloading one compliance officer.
        """
        print("🔄 Running Workload Balancing optimization...")
        print(f"💡 Strategy: Ensure no role handles more than {max_workload_per_role} controls")
        
        # Filter roles that don't exceed workload limit
        balanced_roles = []
        for i, role in self.scywf_roles.iterrows():
            current_workload = len(role['controls'])
            if current_workload <= max_workload_per_role:
                balanced_roles.append((i, current_workload, role))
        
        # Sort by workload (ascending) then by cost (ascending)
        balanced_roles.sort(key=lambda x: (x[1], x[2]['annual_cost']))
        
        selected_roles = []
        covered_controls = set()
        total_cost = 0
        workload_distribution = {}
        
        # Select roles ensuring balanced workload
        for role_idx, workload, role in balanced_roles:
            new_controls = set(role['controls']) - covered_controls
            if new_controls:
                selected_roles.append(role)
                covered_controls.update(role['controls'])
                total_cost += role['annual_cost']
                workload_distribution[role['id']] = workload
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        
        # Calculate workload balance score (lower is better)
        workloads = list(workload_distribution.values())
        balance_score = max(workloads) - min(workloads) if workloads else 0
        
        result = {
            'status': 'optimal',
            'method': 'Workload Balancing',
            'strategy': 'Distribute responsibilities evenly',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'controls_covered': list(covered_controls),
            'role_count': len(selected_roles),
            'workload_distribution': workload_distribution,
            'balance_score': balance_score,
            'max_workload': max(workloads) if workloads else 0
        }
        
        print(f"✅ Workload balancing completed!")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"⚖️ Balance score: {balance_score} (lower is better)")
        print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
        
        return result
    
    def optimize_risk_based(self, critical_threshold: int = 80) -> Dict:
        """
        Strategy 4: Risk-Based Optimization
        Prioritize roles based on risk criticality of ECC controls.
        
        Real-world example: Prioritize incident response and access control 
        roles over less critical assessment tasks.
        """
        print("🔄 Running Risk-Based optimization...")
        print(f"💡 Strategy: Prioritize controls with risk score ≥ {critical_threshold}")
        
        # Calculate role risk scores based on controls they cover
        role_risk_scores = []
        for i, role in self.scywf_roles.iterrows():
            total_risk = sum(self.control_risk_scores.get(control, 0) for control in role['controls'])
            avg_risk = total_risk / len(role['controls']) if len(role['controls']) > 0 else 0
            risk_efficiency = avg_risk / role['annual_cost'] * 10000
            
            role_risk_scores.append((i, avg_risk, risk_efficiency, role))
        
        # Sort by risk efficiency (descending)
        role_risk_scores.sort(key=lambda x: x[2], reverse=True)
        
        selected_roles = []
        covered_controls = set()
        total_cost = 0
        critical_controls_covered = 0
        
        # First, ensure all critical controls are covered
        critical_controls = [
            control for control, risk in self.control_risk_scores.items() 
            if risk >= critical_threshold
        ]
        
        for role_idx, avg_risk, risk_efficiency, role in role_risk_scores:
            # Check if this role covers any uncovered critical controls
            role_critical_controls = set(role['controls']) & set(critical_controls)
            uncovered_critical = role_critical_controls - covered_controls
            
            if uncovered_critical or len(covered_controls) < len(self.nca_controls) * 0.95:
                selected_roles.append(role)
                covered_controls.update(role['controls'])
                total_cost += role['annual_cost']
                
                # Count critical controls covered
                critical_controls_covered = len(set(critical_controls) & covered_controls)
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        critical_coverage = critical_controls_covered / len(critical_controls) if critical_controls else 1
        
        result = {
            'status': 'optimal',
            'method': 'Risk-Based Optimization',
            'strategy': 'Prioritize by risk criticality',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'critical_coverage_percentage': critical_coverage * 100,
            'controls_covered': list(covered_controls),
            'critical_controls_covered': critical_controls_covered,
            'role_count': len(selected_roles)
        }
        
        print(f"✅ Risk-based optimization completed!")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"🚨 Critical coverage: {critical_coverage*100:.1f}%")
        print(f"📊 Overall coverage: {coverage_achieved*100:.1f}%")
        
        return result
    
    def optimize_time_to_compliance(self, deadline_days: int = 90) -> Dict:
        """
        Strategy 5: Time Optimization
        Optimize for fastest implementation to meet audit deadlines.
        
        Real-world example: Assign more staff temporarily to implement 
        ECC quickly before an audit.
        """
        print("🔄 Running Time-to-Compliance optimization...")
        print(f"💡 Strategy: Achieve compliance within {deadline_days} days")
        
        # Implementation time estimates (in days) for each role
        role_implementation_time = {
            'CISO': 30,           # Executive decisions are quick
            'COMPLIANCE': 45,     # Documentation and processes
            'DATA-PROT': 60,      # Privacy assessments take time
            'SEC-ARCH': 75,       # Architecture design is complex
            'SOC-MGR': 45,        # Operational setup
            'SEC-ANALYST': 30,    # Monitoring tools deployment
            'VULN-MGR': 45,       # Vulnerability processes
            'NET-SEC': 60,        # Network security implementation
            'INCIDENT-RESP': 30,  # Response procedures
            'RISK-ANALYST': 45    # Risk assessments
        }
        
        # Calculate time efficiency (coverage per day)
        time_efficient_roles = []
        for i, role in self.scywf_roles.iterrows():
            impl_time = role_implementation_time.get(str(role['id']), 60)  # Default 60 days
            time_efficiency = len(role['controls']) / impl_time
            
            time_efficient_roles.append((i, time_efficiency, impl_time, role))
        
        # Sort by time efficiency (descending)
        time_efficient_roles.sort(key=lambda x: x[1], reverse=True)
        
        selected_roles = []
        covered_controls = set()
        total_cost = 0
        max_implementation_time = 0
        
        for role_idx, time_eff, impl_time, role in time_efficient_roles:
            if impl_time <= deadline_days:  # Only select roles that can be implemented in time
                new_controls = set(role['controls']) - covered_controls
                if new_controls:
                    selected_roles.append(role)
                    covered_controls.update(role['controls'])
                    total_cost += role['annual_cost']
                    max_implementation_time = max(max_implementation_time, impl_time)
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        
        result = {
            'status': 'optimal' if max_implementation_time <= deadline_days else 'delayed',
            'method': 'Time-to-Compliance Optimization',
            'strategy': 'Optimize for compliance speed',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'controls_covered': list(covered_controls),
            'role_count': len(selected_roles),
            'implementation_time_days': max_implementation_time,
            'deadline_met': max_implementation_time <= deadline_days
        }
        
        print(f"✅ Time optimization completed!")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"⏱️ Implementation time: {max_implementation_time} days")
        print(f"🎯 Deadline met: {'Yes' if max_implementation_time <= deadline_days else 'No'}")
        
        return result
    
    def optimize_compliance_coverage(self, allow_overlap: bool = False) -> Dict:
        """
        Strategy 6: Compliance Coverage Optimization
        Ensure 100% coverage with minimal overlap.
        
        Real-world example: Map roles so every ECC requirement has a 
        responsible person, with no duplication.
        """
        print("🔄 Running Compliance Coverage optimization...")
        print("💡 Strategy: 100% coverage with minimal role overlap")
        
        # Create a mapping of controls to roles that can handle them
        control_to_roles = {}
        for control in self.nca_controls['id']:
            control_to_roles[control] = []
            for i, role in self.scywf_roles.iterrows():
                if control in role['controls']:
                    control_to_roles[control].append((i, role))
        
        selected_roles = []
        covered_controls = set()
        total_cost = 0
        overlap_count = 0
        
        # Ensure each control is covered by at least one role
        for control, capable_roles in control_to_roles.items():
            if control not in covered_controls:
                # Choose the most cost-effective role for this control
                if capable_roles:
                    # Sort by cost efficiency for this specific control
                    capable_roles.sort(key=lambda x: x[1]['annual_cost'] / len(x[1]['controls']))
                    
                    best_role_idx, best_role = capable_roles[0]
                    
                    # Check if this role is already selected
                    role_already_selected = any(
                        selected_role['id'] == best_role['id'] 
                        for selected_role in selected_roles
                    )
                    
                    if not role_already_selected:
                        selected_roles.append(best_role)
                        total_cost += best_role['annual_cost']
                    
                    # Update covered controls
                    new_controls = set(best_role['controls'])
                    overlap_with_existing = new_controls & covered_controls
                    overlap_count += len(overlap_with_existing)
                    covered_controls.update(new_controls)
        
        coverage_achieved = len(covered_controls) / len(self.nca_controls)
        
        result = {
            'status': 'optimal' if coverage_achieved >= 1.0 else 'incomplete',
            'method': 'Compliance Coverage Optimization',
            'strategy': '100% coverage with minimal overlap',
            'selected_roles': selected_roles,
            'total_cost': total_cost,
            'coverage_percentage': coverage_achieved * 100,
            'controls_covered': list(covered_controls),
            'role_count': len(selected_roles),
            'overlap_count': overlap_count,
            'perfect_coverage': coverage_achieved >= 1.0
        }
        
        print(f"✅ Compliance coverage optimization completed!")
        print(f"💰 Total cost: ${total_cost:,.0f}")
        print(f"📊 Coverage: {coverage_achieved*100:.1f}%")
        print(f"🔄 Control overlaps: {overlap_count}")
        
        return result
    
    def compare_real_world_strategies(self, budget: float = 1500000) -> pd.DataFrame:
        """
        Compare all real-world optimization strategies.
        """
        print("🔄 Comparing all real-world optimization strategies...")
        
        strategies = [
            ('Resource Minimization', self.optimize_resource_minimization),
            ('Skill Utilization', self.optimize_skill_utilization),
            ('Workload Balancing', self.optimize_workload_balancing),
            ('Risk-Based', self.optimize_risk_based),
            ('Time Optimization', lambda: self.optimize_time_to_compliance(90)),
            ('Compliance Coverage', self.optimize_compliance_coverage)
        ]
        
        results = []
        
        for strategy_name, strategy_func in strategies:
            try:
                result = strategy_func()
                
                results.append({
                    'Strategy': strategy_name,
                    'Status': result['status'],
                    'Total Cost': f"${result['total_cost']:,.0f}",
                    'Coverage (%)': f"{result['coverage_percentage']:.1f}%",
                    'Role Count': result['role_count'],
                    'Efficiency': f"{result.get('efficiency_score', 0):.2f}",
                    'Special Metric': self._get_special_metric(strategy_name, result)
                })
                
            except Exception as e:
                results.append({
                    'Strategy': strategy_name,
                    'Status': 'error',
                    'Total Cost': 'N/A',
                    'Coverage (%)': 'N/A',
                    'Role Count': 'N/A',
                    'Efficiency': 'N/A',
                    'Special Metric': str(e)
                })
        
        comparison_df = pd.DataFrame(results)
        print("\n📊 Real-World Strategy Comparison:")
        print("=" * 80)
        print(comparison_df.to_string(index=False))
        
        return comparison_df
    
    def _get_special_metric(self, strategy_name: str, result: Dict) -> str:
        """Get strategy-specific metric for comparison."""
        if strategy_name == 'Resource Minimization':
            return f"Team size: {result['role_count']}"
        elif strategy_name == 'Skill Utilization':
            savings = result.get('training_savings', 0)
            return f"Training savings: ${savings:,.0f}"
        elif strategy_name == 'Workload Balancing':
            balance = result.get('balance_score', 0)
            return f"Balance score: {balance}"
        elif strategy_name == 'Risk-Based':
            critical = result.get('critical_coverage_percentage', 0)
            return f"Critical coverage: {critical:.1f}%"
        elif strategy_name == 'Time Optimization':
            days = result.get('implementation_time_days', 0)
            return f"Implementation: {days} days"
        elif strategy_name == 'Compliance Coverage':
            overlap = result.get('overlap_count', 0)
            return f"Overlaps: {overlap}"
        else:
            return "N/A"
    
    def _calculate_savings(self, selected_roles: List) -> float:
        """Calculate savings compared to hiring full team."""
        full_team_cost = self.scywf_roles['annual_cost'].sum()
        selected_cost = sum(role['annual_cost'] for role in selected_roles)
        return full_team_cost - selected_cost


if __name__ == "__main__":
    # Example usage
    optimizer = RealWorldOptimizer()
    
    print("🚀 NCA-ECC Real-World Workforce Optimization")
    print("=" * 60)
    
    # Run comparison of all strategies
    comparison = optimizer.compare_real_world_strategies()
    
    # Save results
    comparison.to_csv('real_world_optimization_comparison.csv', index=False)
    print(f"\n💾 Results saved to 'real_world_optimization_comparison.csv'")