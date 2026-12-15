module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenEligible

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

omit [Fintype I] in
theorem FirstStep.agree (h : FirstStep v f j) (e : ∀ i, i ≤ j → f i = f' i) :
    FirstStep v f' j := by
  have same (A) (l : A < bit j) : Seen v f j A → Seen v f' j A := by
    rintro ⟨B,b,w,p⟩
    refine ⟨B,b,w,?_⟩
    rwa [← e j le_rfl,← sel_agree (lt_of_le_of_lt b l) (fun i hi => e i hi.le)]
  obtain ⟨⟨A,l,a⟩,r⟩ := h
  refine ⟨⟨A,l,same _ l a⟩,fun B b wt x nx fx => same B b (r _ b wt x ?_ ?_)⟩
  · have u : named f j = named f' j :=
      image_congr (fun i hi => e i (mem_range.mp hi).le)
    rwa [u]
  rwa [sel_agree b (fun i hi => e i hi.le)]

theorem Start.additional (w : Start v f s m) (g : Hull v)
    (low : m+2 ≤ n) (high : n < 11) (u : OneTo f n) (steps : Steps v f m n) :
    ∃ f' : ℕ → I, OneTo f' (n+1) ∧ Steps v f' m (n+1) ∧
      (∀ i, i < n → f i = f' i) := by
  obtain ⟨A,ha,⟨wt,x,nx,fac⟩,first⟩ := w.find g low high u
  let p := fun i => if i = n then x else f i
  have same (i) (hi : i < n) : f i = p i := by simp [p,hi.ne]
  have pn : p n = x := by simp [p]
  refine ⟨p,?_,?_,same⟩
  · intro i j hi hj h
    have ne (k) (hk : k < n) : p k ≠ x := by
      rw [← same k hk]
      intro eq
      exact nx (eq ▸ mem_image_of_mem f (mem_range.mpr hk))
    rcases Nat.lt_or_eq_of_le (Nat.le_of_lt_succ hi) with l|l <;>
      rcases Nat.lt_or_eq_of_le (Nat.le_of_lt_succ hj) with r|r
    · exact u i j l r ((same i l).trans (h.trans (same j r).symm))
    · exact (ne i l (h.trans (r.symm ▸ pn))).elim
    · exact (ne j r (h.symm.trans (l.symm ▸ pn))).elim
    · omega
  intro j jlo jhi
  by_cases eq : j = n
  · subst j
    have f0 : Face v (insert (p n) (sel p A)) := by rw [pn,← sel_agree ha same];exact fac
    refine ⟨⟨A,ha,A,le_rfl,wt,f0⟩,fun B b wk y ny fy => ⟨A,?_,wt,f0⟩⟩
    apply first B b
    refine ⟨wk,y,?_,?_⟩
    · have r : named f n = named p n := image_congr (fun i hi => same i (mem_range.mp hi))
      rwa [r]
    rwa [sel_agree b same]
  exact (steps j jlo (by omega)).agree fun i h => same i (by omega)

theorem Start.finish (w : Start v f s m) (g : Hull v) :
    ∃ f' : ℕ → I, OneTo f' 11 ∧ Steps v f' m 11 ∧
      (∀ i, i < m+2 → f i = f' i) := by
  have enough : m+2 ≤ 11 := by
    unfold Start at w
    exact Nat.add_le_add_right w.upper 2
  suffices all : ∀ d, m+2+d ≤ 11 → ∃ p : ℕ → I,
      OneTo p (m+2+d) ∧ Steps v p m (m+2+d) ∧ (∀ i, i < m+2 → f i = p i) by
    have e := all (11-(m+2)) (by omega)
    rwa [Nat.add_sub_of_le enough] at e
  intro d
  induction d with
  | zero => exact fun _ => ⟨f,w.inj,fun j h l => by omega,fun _ _ => rfl⟩
  | succ d ih =>
    intro le
    obtain ⟨p,a,b,c⟩ := ih (by omega)
    obtain ⟨q,u,k,e⟩ := (w.agree c).additional g (by omega) (by omega) a b
    exact ⟨q,u,k,fun i hi => (c i hi).trans (e i (by omega))⟩

end
end EpsNets3D.Transversals.Eleven
