module

public import EpsNetsAnalysis.Transversals.Remaining.HullPaint

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable {v : I → Space 3} {V : Finset I} {i k : I}

def exposedEdge (v : I → Space 3) (V : Finset I) (i k : I) :=
  ∃ a : Score, a (v i) = a (v k) ∧ ∀ l ∈ V, l ≠ i → l ≠ k → a (v l) < a (v i)

-- 三维凸多面体边图的四色定理。输入只涉及顶点和支撑平面，无抽样或费用假设。
def FourColors :=
  ∀ {I : Type} (v : I → Space 3) (V : Finset I), Set.InjOn v V →
    points v V = V → ∃ c : I → Fin 4,
      ∀ i ∈ V, ∀ k ∈ V, i ≠ k → exposedEdge v V i k → c k ≠ c i

omit [Fintype I] in
theorem tilt_edge {a : Score} (e : a (v i) < a (v k))
    (m : i ∈ points v V) (l : k ∈ V) (d : i ≠ k)
    (t : ∀ j ∈ V, j ≠ i → j ≠ k → a (v j) < a (v i)) : exposedEdge v V i k := by
  obtain ⟨b,r⟩ := (mem_filter.mp m).2
  have g := r k l d.symm
  let u := b (v i)-b (v k)
  let w := a (v k)-a (v i)
  refine ⟨u • a+w • b,?_,fun j n p q => ?_⟩
  · simp only [LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul,u,w]
    ring
  · simp only [LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul]
    exact add_lt_add (mul_lt_mul_of_pos_left (t j n p q) (sub_pos.mpr g))
      (mul_lt_mul_of_pos_left (r j n p) (sub_pos.mpr e))

omit [Fintype I] in
theorem edge_iff (z : points v V = V) (m : i ∈ V) (l : k ∈ V) (d : i ≠ k) :
    pairTop v V i k ↔ exposedEdge v V i k := by
  constructor
  · rintro ⟨a,h⟩
    rcases lt_trichotomy (a (v i)) (a (v k)) with e|e|e
    · exact tilt_edge e (by rw [z];exact m) l d fun j n p q => (h j n p q).1
    · exact ⟨a,e,fun j n p q => (h j n p q).1⟩
    obtain ⟨u,g,t⟩ := tilt_edge e (by rw [z];exact l) m d.symm (fun j n p q => (h j n q p).2)
    exact ⟨u,g.symm,fun j n p q => (t j n q p).trans_eq g⟩
  rintro ⟨a,e,h⟩
  exact ⟨a,fun j n p q => ⟨h j n p q,(h j n p q).trans_eq e⟩⟩

omit [Fintype I] in
theorem FourColors.paint (ct : FourColors) (t : Function.Injective v) : ShortColors v := by
  intro V _ z
  obtain ⟨c,h⟩ := ct v V t.injOn z
  exact ⟨c,fun i m k l d e => h i m k l d ((edge_iff z m l d).mp e)⟩

end
end EpsNets3D.Transversals.Records
