module

public import EpsNetsAnalysis.Transversals.Dual.Plane
public import EpsNetsAnalysis.Transversals.Dual.Weight
public import EpsNetsAnalysis.Transversals.Attainment
public import EpsNetsAnalysis.TwoB.Goal

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

variable {l h : ℝ} {s : ℕ}

def includeOpen (E : Bucket l h) : Interval l h :=
  (⟨E.val,E.property.1,E.property.2.1⟩,false)

theorem include_inj : Function.Injective (includeOpen (l:=l) (h:=h)) :=
  fun _ _ e => Subtype.ext (congrArg (fun i : Interval l h => i.1.val) e)

theorem sharp_dual (hl : 0 < l) (lh : l < h) (hi : h ≤ 2^(s+1)*l) (z : 1 < t) :
    ∃ n, Opt.Maximum (query l h) (1/t) n ∧
      t*weight t/3200000 < n ∧ (n:ℝ) ≤ factor s * (t*weight t) := by
  have a : 0 < t := by linarith
  obtain ⟨A,g,u⟩ := dual_log_at_least hl lh (show 0 < 1/t by positivity)
    ((div_lt_one a).mpr z)
  have inst : Nonempty (Interval l h) := ⟨includeOpen g.choose⟩
  obtain ⟨n,m,v⟩ := Opt.maximum (upper hl hi z.le)
  obtain ⟨T,w,b⟩ := m.transfer (R := fun q i => inside i q) includeOpen include_inj
    (fun q i => radial_lt i.val q) A g
  have d := u T w
  rw [one_div,one_div,inv_inv] at d
  have o : (logInv t:ℝ)*t < 1600000*T.card := by
    apply (mul_lt_mul_of_pos_right d a).trans_eq
    field_simp
  refine ⟨n,m,?_,v.trans (cost_weight _ a.le)⟩
  rw [div_lt_iff₀ (by norm_num : (0:ℝ)<3200000)]
  have k : (T.card:ℝ) ≤ n := by exact_mod_cast b
  linarith only [k,o,mul_le_mul_of_nonneg_left (weight_bounds t).2 a.le]

/-- 轴比区间内任意混合边界的对偶强网。最坏最小值在某个有限输入上取到。 -/
theorem dual_order (hl : 0 < l) (lh : l < h) :
    ∃ C : ℝ, 0 < C ∧ ∀ t : ℝ, 1 < t →
      ∃ n, Opt.Maximum (query l h) (1/t) n ∧
        t*Real.log (2+(invAck t:ℝ))/3200000 < n ∧
        (n:ℝ) ≤ C * (t*Real.log (2+(invAck t:ℝ))) := by
  obtain ⟨j,_,w⟩ := exists_nat_pow_near (x := h/l) (y := (2:ℝ))
    ((le_div_iff₀ hl).mpr (by simpa using lh.le)) (by norm_num)
  have := capacity_pos
  exact ⟨factor j,by unfold factor; positivity,fun _ z =>
    sharp_dual hl lh ((div_lt_iff₀ hl).mp w).le z⟩

end
end EpsNets3D.Transversals.Dual
