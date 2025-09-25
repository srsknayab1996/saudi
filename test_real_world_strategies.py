#!/usr/bin/env python3
"""
Test Script for Real-World Optimization Strategies
===============================================

This script demonstrates all 6 real-world optimization strategies
that companies actually use for NCA-ECC compliance workforce planning.

Author: Lucky
"""

from real_world_optimizer import RealWorldOptimizer
import pandas as pd

def main():
    print("🚀 Saudi Cybersecurity Workforce Optimization - Real-World Strategies")
    print("=" * 80)
    
    # Initialize the optimizer
    optimizer = RealWorldOptimizer()
    
    print("\n📋 Available Job Roles in SCyWF Framework:")
    print("-" * 50)
    for _, role in optimizer.scywf_roles.iterrows():
        print(f"• {role['name']} ({role['id']}) - ${role['annual_cost']:,}/year")
    
    print(f"\n🔒 NCA-ECC Controls to Cover: {len(optimizer.nca_controls)}")
    print("-" * 50)
    for _, control in optimizer.nca_controls.iterrows():
        print(f"• {control['id']}: {control['name']} (Priority: {control['priority']})")
    
    print("\n" + "=" * 80)
    print("STRATEGY 1: RESOURCE OPTIMIZATION")
    print("Minimize number of roles while maintaining coverage")
    print("=" * 80)
    resource_result = optimizer.optimize_resource_minimization(min_coverage=0.95)
    
    print("\n" + "=" * 80)
    print("STRATEGY 2: SKILL UTILIZATION")
    print("Use existing employee skills instead of hiring new staff")
    print("=" * 80)
    skill_result = optimizer.optimize_skill_utilization()
    
    print("\n" + "=" * 80)
    print("STRATEGY 3: WORKLOAD BALANCING")
    print("Distribute ECC responsibilities evenly to prevent overload")
    print("=" * 80)
    workload_result = optimizer.optimize_workload_balancing(max_workload_per_role=3)
    
    print("\n" + "=" * 80)
    print("STRATEGY 4: RISK-BASED OPTIMIZATION")
    print("Prioritize roles based on risk criticality of ECC controls")
    print("=" * 80)
    risk_result = optimizer.optimize_risk_based(critical_threshold=80)
    
    print("\n" + "=" * 80)
    print("STRATEGY 5: TIME OPTIMIZATION")
    print("Optimize for fastest implementation to meet audit deadlines")
    print("=" * 80)
    time_result = optimizer.optimize_time_to_compliance(deadline_days=90)
    
    print("\n" + "=" * 80)
    print("STRATEGY 6: COMPLIANCE COVERAGE")
    print("Ensure 100% coverage with minimal overlap")
    print("=" * 80)
    compliance_result = optimizer.optimize_compliance_coverage()
    
    print("\n" + "=" * 80)
    print("COMPARISON OF ALL STRATEGIES")
    print("=" * 80)
    comparison = optimizer.compare_real_world_strategies()
    
    # Save detailed results
    save_detailed_results({
        'Resource Optimization': resource_result,
        'Skill Utilization': skill_result,
        'Workload Balancing': workload_result,
        'Risk-Based': risk_result,
        'Time Optimization': time_result,
        'Compliance Coverage': compliance_result
    })
    
    print(f"\n💾 Detailed results saved to 'real_world_strategies_detailed.json'")
    print(f"📊 Comparison saved to 'real_world_optimization_comparison.csv'")
    
    # Show key insights
    print("\n" + "=" * 80)
    print("KEY INSIGHTS")
    print("=" * 80)
    show_key_insights({
        'Resource Optimization': resource_result,
        'Skill Utilization': skill_result,
        'Workload Balancing': workload_result,
        'Risk-Based': risk_result,
        'Time Optimization': time_result,
        'Compliance Coverage': compliance_result
    })

def save_detailed_results(results_dict):
    """Save detailed results to JSON file."""
    import json
    
    # Convert results to JSON-serializable format
    serializable_results = {}
    for strategy, result in results_dict.items():
        serializable_results[strategy] = {}
        for key, value in result.items():
            if key == 'selected_roles':
                # Convert roles to serializable format
                roles_list = []
                for role in value:
                    if hasattr(role, 'to_dict'):
                        roles_list.append(role.to_dict())
                    else:
                        roles_list.append(role)
                serializable_results[strategy][key] = roles_list
            else:
                serializable_results[strategy][key] = value
    
    with open('real_world_strategies_detailed.json', 'w') as f:
        json.dump(serializable_results, f, indent=2, default=str)

def show_key_insights(results_dict):
    """Show key insights from all strategies."""
    # Cost comparison
    costs = {name: result.get('total_cost', 0) for name, result in results_dict.items()}
    min_cost_strategy = min(costs, key=lambda x: costs[x])
    max_cost_strategy = max(costs, key=lambda x: costs[x])
    
    print(f"💰 Most Cost-Effective: {min_cost_strategy} (${costs[min_cost_strategy]:,.0f})")
    print(f"💸 Highest Cost: {max_cost_strategy} (${costs[max_cost_strategy]:,.0f})")
    
    # Coverage comparison
    coverage = {name: result.get('coverage_percentage', 0) for name, result in results_dict.items()}
    best_coverage = max(coverage, key=lambda x: coverage[x])
    
    print(f"📊 Best Coverage: {best_coverage} ({coverage[best_coverage]:.1f}%)")
    
    # Role count comparison
    role_counts = {name: result.get('role_count', 0) for name, result in results_dict.items()}
    min_roles = min(role_counts, key=lambda x: role_counts[x])
    max_roles = max(role_counts, key=lambda x: role_counts[x])
    
    print(f"👥 Smallest Team: {min_roles} ({role_counts[min_roles]} roles)")
    print(f"👥 Largest Team: {max_roles} ({role_counts[max_roles]} roles)")
    
    # Strategy-specific insights
    print(f"\n🎯 Strategy-Specific Insights:")
    resource_opt = results_dict.get('Resource Optimization', {})
    print(f"  • Resource Optimization: {resource_opt.get('role_count', 0)} roles cover {resource_opt.get('coverage_percentage', 0):.1f}%")
    
    skill_util = results_dict.get('Skill Utilization', {})
    if 'training_savings' in skill_util:
        print(f"  • Skill Utilization: Saves ${skill_util.get('training_savings', 0):,.0f} in training")
    
    workload_bal = results_dict.get('Workload Balancing', {})
    print(f"  • Workload Balancing: Balance score of {workload_bal.get('balance_score', 0)}")
    
    risk_based = results_dict.get('Risk-Based', {})
    if 'critical_coverage_percentage' in risk_based:
        print(f"  • Risk-Based: Covers {risk_based.get('critical_coverage_percentage', 0):.1f}% of critical controls")
    
    time_opt = results_dict.get('Time Optimization', {})
    print(f"  • Time Optimization: Achieves compliance in {time_opt.get('implementation_time_days', 0)} days")
    
    compliance_cov = results_dict.get('Compliance Coverage', {})
    print(f"  • Compliance Coverage: {compliance_cov.get('overlap_count', 0)} control overlaps")

if __name__ == "__main__":
    main()