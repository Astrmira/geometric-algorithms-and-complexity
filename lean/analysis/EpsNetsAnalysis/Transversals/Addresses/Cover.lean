module

public import EpsNetsAnalysis.Transversals.Addresses.Visits

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall Lines.Lattice
variable {N : ℕ} {R : ℝ} {L : Resolution} {x : Fin N → Bits} {S : Finset (Fin N)}

namespace Resolution

theorem group_bound (m : L.Mass x) (v : ((256*2^L.z:ℕ):ℝ) ≤ R)
    (q : Net (point ∘ x) R S) (g : L.Group) :
    size L.t L.n * 2^(4*size L.t L.n) ≤ 131072 * #{i ∈ S | L.group (x i) = g} := by
  let F := S.filter (fun i => L.group (x i) = g)
  let U := F.image (fun i => L.siteNo (x i)) ∩ table L.t L.n
  have b : U.card ≤ F.card := (card_le_card inter_subset_left).trans card_image_le
  by_contra! h
  have s : 131072 * U.card ≤ size L.t L.n * 2^(4*size L.t L.n) :=
    (Nat.mul_le_mul_left _ b).trans h.le
  obtain ⟨j,d,a⟩ := table_hard L.t L.n U inter_subset_right s
  obtain ⟨i,e,_,u,r⟩ := hits m v q g j a
  obtain ⟨l,w⟩ := mem_inter.mp r
  exact disjoint_left.mp d l (mem_inter.mpr ⟨mem_image.mpr ⟨i, mem_filter.mpr ⟨e,u⟩,rfl⟩,w⟩)

theorem lower (m : L.Mass x) (v : ((256*2^L.z:ℕ):ℝ) ≤ R)
    (q : Net (point ∘ x) R S) : size L.t L.n * 2^L.z ≤ 131072*S.card := by
  have p := sum_le_sum (s:=univ) fun g _ => group_bound m v q g
  rw [sum_const,card_univ,card_group,smul_eq_mul,←mul_sum,
    ←card_eq_sum_card_fiberwise (f:=fun i => L.group (x i)) (fun i _ => mem_univ _)] at p
  refine le_trans (le_of_eq ?_) p
  simp only [z,pow_add]
  ring

theorem useful (m : L.Mass x) (v : ((256*2^L.z:ℕ):ℝ) ≤ R)
    (q : Net (point ∘ x) R S) : (L.z+1)*2^L.z ≤ 5000000*S.card := by
  have u := L.bounds
  have l := size_pos L.t L.n
  have p := Nat.mul_le_mul_right (2^L.z) (show L.z + 1 ≤ 38*size L.t L.n by omega)
  rw [Nat.mul_assoc] at p
  have w := lower m v q
  omega

end Resolution

def level (z : ℕ) (h : 512 ≤ z) := (sweep z h).choose

theorem level_eq (z : ℕ) (h : 512 ≤ z) : (level z h).z = z := (sweep z h).choose_spec

def required (z : ℕ) := 8192 * (z+1) * 2^z

def Good (x : Fin N → Bits) :=
  ∀ z (h : 512 ≤ z), required z ≤ N → (level z h).Mass x

theorem progress_good (a d N : ℕ) (u : Odd d) : Good (progression a d N) := by
  intro z h e
  apply Resolution.odd_mass _ _ _ u
  apply le_trans _ e
  rw [Resolution.length_pow,level_eq]
  have s := (level z h).bounds
  rw [level_eq] at s
  exact Nat.mul_le_mul_right _ (by unfold required at e;omega)

end
end EpsNets3D.Transversals.Addresses
