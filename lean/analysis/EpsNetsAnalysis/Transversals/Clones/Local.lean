module

public import EpsNetsAnalysis.Transversals.Clones.Curve

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

omit [Fintype I] in
theorem rational_set (n : ℕ) (g : x < y) :
    ∃ f : Fin n → ℚ, Function.Injective f ∧ ∀ i, x < f i ∧ (f i:ℝ) < y := by
  induction n generalizing x with
  | zero => exact ⟨Fin.elim0,fun i => Fin.elim0 i,fun i => Fin.elim0 i⟩
  | succ n ih =>
    obtain ⟨r,a,b⟩ := exists_rat_btwn g
    obtain ⟨f,c,v⟩ := ih b
    have h (i) : r < f i := by exact_mod_cast (v i).1
    refine ⟨Fin.cons r f,?_,?_⟩
    · intro i j
      cases i using Fin.cases <;> cases j using Fin.cases
      · simp
      · next j => intro k;exact ((h j).ne (by simpa using k)).elim
      · next i => intro k;exact ((h i).ne' (by simpa using k)).elim
      · simp only [Fin.cons_succ,Fin.succ_inj]; exact fun k => c k
    intro i
    cases i using Fin.cases
    · simpa using And.intro a b
    next j => simpa using And.intro (a.trans (v j).1) (v j).2

structure Close (ρ x y : ℝ) : Prop where
  pos : 0 < x
  low : 4 < P x
  high : P x < 4*ρ
  uu : edge (U x) (U y)
  tt : edge (T x) (T y)
  back : 2*inner ℝ (T x) (U y) < ‖T x‖^2

theorem usable (e : 1 < ρ) (n : ℕ) :
    ∃ f : Fin n → ℚ, Function.Injective f ∧ ∀ i j, Close ρ (f i) (f j) := by
  obtain ⟨z,h,l,r⟩ := critical e
  have u : U z ≠ 0 := by
    intro a
    have t := U_norm h
    rw [a,norm_zero,zero_pow (by decide : 2 ≠ 0)] at t
    exact (by have := P_pos h; positivity : 0 < 1/P z).ne t
  have t : T z ≠ 0 := by
    intro a
    have k := T_norm z
    rw [a,norm_zero] at k
    linarith
  have g : ∀ᶠ v : ℝ × ℝ in 𝓝 (z,z), Close ρ v.1 v.2 := by
    have a := continuous_fst.continuousAt (x:=(z,z))
    have b := continuous_snd.continuousAt (x:=(z,z))
    have u1 := (u_cont h).comp a
    have u2 := (u_cont h).comp b
    have t1 := (t_cont h).comp a
    have t2 := (t_cont h).comp b
    filter_upwards [continuousAt_const.eventually_lt a h,
      continuousAt_const.eventually_lt ((p_cont h).comp a) l,
      ((p_cont h).comp a).eventually_lt continuousAt_const r,
      (u1.norm.pow 2).eventually_lt (continuousAt_const.mul (u1.inner u2)) (edge_self u),
      (t1.norm.pow 2).eventually_lt (continuousAt_const.mul (t1.inner t2)) (edge_self t),
      (continuousAt_const.mul (t1.inner u2)).eventually_lt (t1.norm.pow 2) (reverse h l)]
      with i a1 b1 c1 d1 e1 f1
    exact ⟨a1,b1,c1,d1,e1,f1⟩
  obtain ⟨δ,v,w⟩ := Metric.eventually_nhds_iff.mp g
  obtain ⟨f,b,c⟩ := rational_set n (show z < z+δ by linarith)
  have y (i) : dist (f i:ℝ) z < δ := by
    rw [Real.dist_eq,abs_lt]
    constructor <;> linarith [c i]
  exact ⟨f,b,fun i j => w (y:=(f i,f j)) (by rw [Prod.dist_eq];exact max_lt (y i) (y j))⟩

end
end EpsNets3D.Transversals.Clone
