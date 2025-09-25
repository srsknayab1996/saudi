#!/usr/bin/env python3
"""
Test Real-World Optimization Strategies
======================================

Quick test script to validate all real-world optimization strategies.
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from real_world_optimizer import RealWorldOptimizer

def test_all_strategies():
    """Test all real-world optimization strategies."""
    print("🧪 Testing Real-World Optimization Strategies")
    print("=" * 60)
    
    try:
        # Initialize optimizer
        optimizer = RealWorldOptimizer()
        print("✅ Optimizer initialized successfully")
        
        # Test each strategy
        strategies = [
            ("Resource Minimization", optimizer.optimize_resource_minimization),
            ("Skill Utilization", optimizer.optimize_skill_utilization),
            ("Workload Balancing", optimizer.optimize_workload_balancing),
            ("Risk-Based", optimizer.optimize_risk_based),
            ("Time Optimization", lambda: optimizer.optimize_time_to_compliance(90)),
            ("Compliance Coverage", optimizer.optimize_compliance_coverage)
        ]
        
        results = {}
        
        for strategy_name, strategy_func in strategies:
            print(f"\n🔄 Testing {strategy_name}...")
            try:
                result = strategy_func()
                results[strategy_name] = result
                print(f"✅ {strategy_name}: {result['status']} - ${result['total_cost']:,.0f} - {result['coverage_percentage']:.1f}% coverage")
            except Exception as e:
                print(f"❌ {strategy_name} failed: {str(e)}")
                results[strategy_name] = {'error': str(e)}
        
        # Test comparison function
        print(f"\n🔄 Testing strategy comparison...")
        try:
            comparison = optimizer.compare_real_world_strategies()
            print("✅ Strategy comparison completed")
            print(f"📊 Comparison table generated with {len(comparison)} strategies")
        except Exception as e:
            print(f"❌ Strategy comparison failed: {str(e)}")
        
        print(f"\n🎯 Test Summary:")
        print(f"   Total strategies tested: {len(strategies)}")
        successful = sum(1 for r in results.values() if 'error' not in r)
        print(f"   Successful: {successful}/{len(strategies)}")
        print(f"   Success rate: {successful/len(strategies)*100:.1f}%")
        
        return results
        
    except Exception as e:
        print(f"❌ Test failed with error: {str(e)}")
        return None

if __name__ == "__main__":
    test_all_strategies()