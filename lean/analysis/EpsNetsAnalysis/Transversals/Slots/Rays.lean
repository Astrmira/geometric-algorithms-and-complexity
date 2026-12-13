module

public import EpsNetsAnalysis.Transversals.Slots.Expansion
public import EpsNetsAnalysis.Transversals.Navigation.Sweep

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav Filter Topology
variable {I : Type} [Fintype I] {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {m n B t d D : ℕ} {c : Bool}

def rays (x : I → H) (n : ℕ) (t : ℝ) (u : I × Fin n) : H :=
  (1+t*(u.2.val:ℝ)) • x u.1

omit [Fintype I] in
theorem ray_cont (u : I × Fin n) : Continuous (fun t => rays x n t u) :=
  (continuous_const.add (continuous_id.mul continuous_const)).smul continuous_const

omit [Fintype I] in
theorem rays_back (u : I × Fin n) {t : ℝ} (h : 0 < t) (v : H)
    (e : edge (rays x n t u) v) : edge (x u.1) v := by
  rw [edge,rays,real_inner_smul_left,norm_smul,Real.norm_eq_abs,abs_of_pos (by positivity),
    mul_pow] at e
  set a : ℝ := 1+t*u.2.val
  have p : 1 ≤ a := le_add_of_nonneg_right (by positivity)
  have b : a*‖x u.1‖^2 ≤ a^2*‖x u.1‖^2 :=
    mul_le_mul_of_nonneg_right (by nlinarith) (sq_nonneg _)
  apply lt_of_mul_lt_mul_left _ (show 0 ≤ a by linarith)
  linarith

theorem rays_exist (h : Valid x) (r : Function.Injective x) (p : 0 < n) :
    ∃ t : ℝ,0 < t ∧ Valid (rays x n t) ∧ Function.Injective (rays x n t) ∧
      Expansion (Eucl x) (Eucl (rays x n t)) Prod.fst := by
  have u : ∀ᶠ t in 𝓝 (0:ℝ),∀ a b : I × Fin n,
      (a.1 ≠ b.1 → rays x n t a ≠ rays x n t b) ∧
      (Eucl x a.1 b.1 → Eucl (rays x n t) a b) := by
    apply eventually_all.mpr
    intro a
    apply eventually_all.mpr
    intro b
    have ca := (ray_cont (x:=x) a).continuousAt (x:=(0:ℝ))
    have cb := (ray_cont (x:=x) b).continuousAt (x:=(0:ℝ))
    apply Eventually.and
    · by_cases v : a.1=b.1
      · simp [v]
      have g := (ca.sub cb).eventually_ne (y:=0) (by simpa [rays,sub_eq_zero] using r.ne v)
      exact g.mono fun _ q _ => sub_ne_zero.mp q
    by_cases v : Eucl x a.1 b.1
    · have k := (ca.norm.pow 2).eventually_lt (continuousAt_const.mul (ca.inner cb))
        (show ‖rays x n 0 a‖^2 < 2*inner ℝ (rays x n 0 a) (rays x n 0 b) by
          simpa [rays,Eucl,edge] using v)
      exact k.mono fun _ e _ => e
    simp [v]
  obtain ⟨t,g,l⟩ := ((u.filter_mono (nhdsWithin_le_nhds (s:=Set.Ioi 0))).and
    self_mem_nhdsWithin).exists
  have b : 0 < t := l
  refine ⟨t,b,fun a => smul_ne_zero (by positivity) (h _),?_,fun a d => (g a d).2,?_⟩
  · rintro ⟨i,j⟩ ⟨k,m⟩ y
    have e : i=k := by by_contra w;exact (g _ _).1 w y
    subst k
    have a : 1+t*(j.val:ℝ)=1+t*(m.val:ℝ) := smul_left_injective ℝ (h i) y
    exact Prod.ext rfl (Fin.ext (by exact_mod_cast mul_left_cancel₀ b.ne' (add_left_cancel a)))
  intro i
  refine ⟨(i,⟨0,p⟩),rfl,fun a e => rays_back a b _ ?_⟩
  simpa [Eucl,rays] using e

end
end EpsNets3D.Transversals.Rank
