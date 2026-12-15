module

public import EpsNetsAnalysis.Transversals.Result16.Bits

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


def sourceValues (d N : ℕ) (w : ℝ) : Set ℝ :=
  {x | ∃ (P : Fin N → Space d) (v : Fin N),Function.Injective P ∧
      lp (fromSite P v) ≤ w ∧ gap (fromSite P v)=x}

def graphValues (d N : ℕ) (u : Bool) : Set ℝ :=
  {x | ∃ P : Fin N → Space d,Function.Injective P ∧ gap (graph P u)=x}

def free (A : ℕ → Set ℝ) : Set ℝ := {x | ∃ N,2 ≤ N ∧ x ∈ A N}

def band (A : Set ℝ) (δ t : ℝ) := (1-δ)*t ≤ sSup A ∧ sSup A ≤ (1+δ)*t

theorem bounds {A : Set ℝ} (f : ∀ a ∈ A,a ≤ (1+δ)*x)
    (p : ∃ a ∈ A,(1-δ)*x ≤ a) : band A δ x := by
  obtain ⟨a,b,c⟩ := p
  exact ⟨c.trans (le_csSup ⟨_,f⟩ b),csSup_le ⟨a,b⟩ f⟩

theorem localWitness (q : Example d N w x y) :
    ∃ a ∈ sourceValues d N w,x ≤ a := by
  obtain ⟨P,v,p,_,a,b,_⟩ := q
  exact ⟨_,⟨P,v,p,a,rfl⟩,b⟩

theorem fullWitness (q : Example d N w x y) (u : Bool) :
    ∃ a ∈ graphValues d N u,x ≤ a := by
  obtain ⟨P,_,p,_,_,_,b⟩ := q
  exact ⟨_,⟨P,p,rfl⟩,b u⟩

theorem unpriced [Fintype V] [DecidableEq V] (P : V → Space d) (h : Function.Injective P) (v : V) :
    lp (fromSite P v) ≤ kappa d := single_le (shifted h v)

theorem value_two (c : 8 ≤ T) (q : T ≤ (N:ℝ)) : 2 ≤ N := by
  exact_mod_cast (show 2 ≤ (N:ℝ) by linarith)

theorem value_nontrivial (c : 8 ≤ T) (q : T ≤ (N:ℝ)) : Nontrivial (Fin N) :=
  Fintype.one_lt_card_iff_nontrivial.mp (by rw [Fintype.card_fin];exact value_two c q)

theorem free_size (t : ℝ) (x : ℝ) :
    ∃ N : ℕ,2 ≤ N ∧ t ≤ N ∧ x ≤ log N := by
  obtain ⟨N,a⟩ := exists_nat_gt (max (max t 2) (exp x))
  have p := (le_max_right ..).trans a.le
  obtain ⟨b,c⟩ := max_le_iff.mp ((max_le_iff.mp a.le).1)
  exact ⟨N,by exact_mod_cast c,b,(le_log_iff_exp_le ((exp_pos _).trans_le p)).mpr p⟩

end
end EpsNets3D.Transversals.Navigation16
