module

public import EpsNetsAnalysis.Transversals.Addresses.Signs
public import EpsNetsAnalysis.Transversals.Addresses.Progressions

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall Lines.Lattice
variable {N d : ℕ} {R : ℝ}

/-- 以开球计重、闭球计命中，同时覆盖两种边界约定。 -/
def Net (X : Fin N → Space) (R : ℝ) (S : Finset (Fin N)) :=
  ∀ c : Space, dist common c < 1 →
    (N:ℝ) ≤ R * (#{i | dist (X i) c < 1} : ℕ) → ∃ i ∈ S, dist (X i) c ≤ 1

namespace Resolution

variable (L : Resolution) (x : Fin N → Bits)

def large (j : L.Line) := size L.t L.n < 4 * (L.row j).card

def visits (g : L.Group) (j : L.Line) := univ.filter fun i => L.event g j (x i)

def Mass := ∀ g j, L.large j → N ≤ 256*2^L.z * (L.visits x g j).card

theorem length_pow : 2^L.len = 16*size L.t L.n * 2^L.z := by
  rw [L.length_eq,pow_add,pow_add]
  rfl

theorem visits_eq (g : L.Group) (j : L.Line) : (L.visits x g j).card =
    ∑ i ∈ L.row j, #{a | L.block (x a) = (L.t,g,i)} := by
  have e (i : L.Label) (v : i ∈ L.row j) :
      (L.visits x g j).filter (fun a => L.siteNo (x a) = i) =
      univ.filter (fun a => L.block (x a) = (L.t,g,i)) := by
    ext a
    constructor
    · intro h
      obtain ⟨r,d⟩ := mem_filter.mp h
      obtain ⟨b,c,_⟩ := (mem_filter.mp r).2
      exact mem_filter.mpr ⟨mem_univ _,Prod.ext b (Prod.ext c d)⟩
    intro h
    have w := (mem_filter.mp h).2
    simp only [block,Prod.mk.injEq] at w
    refine mem_filter.mpr ⟨mem_filter.mpr ⟨mem_univ _,w.1,w.2.1,?_⟩,w.2.2⟩
    rwa [w.2.2]
  refine (card_eq_sum_card_fiberwise (s:=L.visits x g j) (t:=L.row j)
    (f:=fun a => L.siteNo (x a)) (fun _ h => (mem_filter.mp h).2.2.2)).trans ?_
  exact sum_congr rfl (fun i v => congrArg Finset.card (e i v))

theorem odd_mass (a N : ℕ) (u : Odd d) (v : 2^L.len ≤ N) :
    L.Mass (progression a d N) := by
  intro g j h
  rw [L.visits_eq]
  let b := N/2^L.len
  have w : N ≤ 2*2^L.len*b := by
    have t : 1 ≤ b := Nat.div_pos v (by positivity)
    have k := Nat.mul_le_mul_left (2^L.len) t
    have p : N = N%2^L.len + 2^L.len*b := (Nat.mod_add_div _ _).symm
    have q := Nat.mod_lt N (by positivity : 0 < 2^L.len)
    rw [Nat.mul_assoc]
    omega
  have l : (L.row j).card*b ≤ ∑ i ∈ L.row j,
      #{a' | L.block (progression a d N a') = (L.t,g,i)} := by
    simpa only [sum_const,smul_eq_mul] using sum_le_sum (s:=L.row j) (fun i _ =>
      L.odd_blocks a N u (L.t,g,i))
  apply w.trans
  apply le_trans _ (Nat.mul_le_mul_left _ l)
  rw [L.length_pow]
  calc
    _ ≤ 2 * (16*(4*(L.row j).card)*2^L.z)*b :=
      Nat.mul_le_mul_right _ (Nat.mul_le_mul_left _ (Nat.mul_le_mul_right _
        (Nat.mul_le_mul_left _ (Nat.le_of_lt h))))
    _ ≤ _ := by ring_nf;omega

variable {L x} {S : Finset (Fin N)}

theorem hits (m : L.Mass x) (v : ((256*2^L.z:ℕ):ℝ) ≤ R)
    (q : Net (point ∘ x) R S) (g : L.Group) (j : L.Line) (h : L.large j) :
    ∃ i ∈ S, L.event g j (x i) := by
  obtain ⟨c,w,r⟩ := L.realizes g j
  have a : L.visits x g j ⊆ univ.filter (fun i => dist ((point ∘ x) i) c < 1) := by
    intro i e
    exact mem_filter.mpr ⟨mem_univ _,(r (x i)).1 (mem_filter.mp e).2⟩
  obtain ⟨i,b,s⟩ := q c w ((show (N:ℝ) ≤ ((256*2^L.z:ℕ):ℝ) * (L.visits x g j).card by
    exact_mod_cast m g j h).trans (mul_le_mul v (by exact_mod_cast card_le_card a)
      (by positivity) (by exact le_trans (by positivity) v)))
  exact ⟨i,b,by_contra (fun e => (not_lt.mpr s) ((r (x i)).2 e))⟩

end Resolution

end
end EpsNets3D.Transversals.Addresses
