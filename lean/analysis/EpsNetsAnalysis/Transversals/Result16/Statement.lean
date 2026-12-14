module

public import EpsNetsAnalysis.Transversals.Result16.Free
public import EpsNetsAnalysis.Transversals.Window16.Limit

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


theorem common (e : 0 < δ) : ∃ T : ℝ,8 ≤ T ∧
    ∀ {d N : ℕ}, T ≤ d → T ≤ N →
      (∀ w : ℝ,T ≤ w → band (sourceValues d N w) δ (base d N w)) ∧
      band (sourceValues d N (kappa d)) δ (totalBase d N) ∧
      (∀ u,band (graphValues d N u) δ (totalBase d N)) ∧
      (∀ w : ℝ,T ≤ w → ∃ (P : Fin N → Space d) (v : Fin N),
        Function.Injective P ∧ integer P ∧ lp (fromSite P v) ≤ w ∧
        (1-δ)*base d N w ≤ gap (fromSite P v) ∧
        ∀ u,(1-δ)*base d N w ≤ gap (graph P u)) := by
  obtain ⟨T,c,h⟩ := Window16.uniform_both e
  refine ⟨T,c,?_⟩
  intro d N p q
  let _ := value_nontrivial c q
  obtain ⟨b,g,r⟩ := h p q
  have x (w : ℝ) (v : T ≤ w) : band (sourceValues d N w) δ (base d N w) := by
    refine bounds ?_ (localWitness (g _ v))
    rintro _ ⟨P,j,i,u,rfl⟩
    exact (b P i (Fintype.card_fin N)).1 j w v u
  have y := x _ (p.trans (axes d))
  rw [base,min_self] at y
  refine ⟨x,y,?_,?_⟩
  · intro u
    refine bounds ?_ (fullWitness r u)
    rintro _ ⟨P,j,rfl⟩
    exact (b P j (Fintype.card_fin N)).2 u
  intro w s
  obtain ⟨P,v,i,j,t,u,a⟩ := g w s
  exact ⟨P,v,i,coordinates j,t,u,a⟩

theorem unrestricted (e : 0 < δ) : ∃ T : ℝ,8 ≤ T ∧
    ∀ {d : ℕ},T ≤ d →
      (∀ w : ℝ,T ≤ w →
        band (free (fun N => sourceValues d N w)) δ (leading d (min (kappa d) w))) ∧
      band (free (fun N => sourceValues d N (kappa d))) δ (leading d (kappa d)) ∧
      ∀ u,band (free (fun N => graphValues d N u)) δ (leading d (kappa d)) := by
  obtain ⟨A,p,h⟩ := allN e
  obtain ⟨B,_,l⟩ := Window16.uniform_lower e
  refine ⟨max A B,p.trans (le_max_left ..),?_⟩
  intro d v
  obtain ⟨g,r⟩ := h ((le_max_left ..).trans v)
  have t (w : ℝ) (m : max A B ≤ w) :
      band (free (fun N => sourceValues d N w)) δ (leading d (min (kappa d) w)) := by
    obtain ⟨N,k,c,z⟩ := free_size B (leading d (min (kappa d) w))
    have u := l ((le_max_right ..).trans v) c ((le_max_right ..).trans m)
    rw [base,min_eq_left z] at u
    obtain ⟨a,b,f⟩ := localWitness u
    exact bounds (g _ ((le_max_left ..).trans m)) ⟨a,⟨N,k,b⟩,f⟩
  have q := t _ (v.trans (axes d))
  rw [min_self] at q
  refine ⟨t,q,?_⟩
  intro u
  obtain ⟨N,k,c,z⟩ := free_size B (leading d (kappa d))
  have a := l ((le_max_right ..).trans v) c ((le_max_right ..).trans (v.trans (axes d)))
  rw [base,min_self,min_eq_left z] at a
  obtain ⟨x,b,f⟩ := fullWitness a u
  exact bounds (r _) ⟨x,⟨N,k,b⟩,f⟩

end
end EpsNets3D.Transversals.Navigation16
