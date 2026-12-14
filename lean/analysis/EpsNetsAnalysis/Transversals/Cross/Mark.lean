module

public import EpsNetsAnalysis.Transversals.Cross.Walk

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}

open TimeGrid
variable {F : ℕ → I → α} {H : ℕ → I → β} {N : ℕ}

variable {U : ℕ → I → γ} {V : ℕ → I → ζ} {z z' : I → ℝ}

variable {times : I → ℕ} {S : Finset I} {W q : ℝ}


def safe (N D : ℕ) (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (K : ℝ) (x : I) :=
  if Surface (view N D X F H x) K then view N D X F H x else fun _ _ => 0

theorem safe_law (N D : ℕ) (X : Finset I) (F : ℕ → I → α) (H : ℕ → I → β)
    (e : 0 ≤ K) (x : I) : Surface (safe N D X F H K x) K := by
  unfold safe
  split
  · assumption
  exact ⟨fun _ _ => le_rfl,fun _ _ _ _ => le_rfl,fun _ _ _ _ => le_rfl,
    fun _ _ _ m => by rw [sub_self]; exact add_nonneg (sub_nonneg.mpr (Nat.cast_le.mpr m)) e,
    fun _ _ _ _ _ _ => by simpa using e⟩

def levelAt (N i : ℕ) := log N-i*log 2

theorem Walk.mark (r : Walk X F H U V z z' D K times A S) (p : Grid X F H)
    (h : 4*K+log 2 ≤ W) (l : (S.card:ℝ) ≤ 2*2^i) :
    Marks (safe N D X F H K) times
      (kept A (typical N D X F H U V z z' K) times (2^i/exp W)) D K W (levelAt N i) := by
  refine ⟨fun _ b => r.limit _ (kept_in.mp b).1,
    fun _ b => by
      rw [safe,ite_eq_left (kept_in.mp b).2.1.1]
      exact (kept_in.mp b).2.1.1,?_,?_⟩
  · intro x b
    obtain ⟨m,⟨g,u⟩,a⟩ := kept_in.mp b
    obtain ⟨e,f⟩ := r.data x m
    have t := r.limit x m
    have y := (u _ (mem_range.mpr t) e S f).trans (mul_le_mul_of_nonneg_left l (exp_pos _).le)
    rw [safe,ite_eq_left g,view_eq _ _ _ _ _ t t,field,levelAt,←log_pow]
    exact diagonal (by positivity) (a.trans (r.weight m)) y h
  intro x b y c t k z
  obtain ⟨m,g,_⟩ := kept_in.mp b
  obtain ⟨l,w,_⟩ := kept_in.mp c
  rw [safe,ite_eq_left g.1,safe,ite_eq_left w.1]
  exact r.agreement p m l t z

end
end EpsNets3D.Transversals.Cross
