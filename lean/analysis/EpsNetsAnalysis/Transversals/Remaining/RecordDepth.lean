module

public import EpsNetsAnalysis.Transversals.Remaining.RecordGrid

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def total {ι : Type} (L : List ι) (f : ι → ℝ) := (L.map f).sum

def binom (m r : ℕ) := m.descFactorial r / r.factorial
theorem binom_eq (m r : ℕ) : binom m r = Nat.choose m r :=
  (Nat.choose_eq_descFactorial_div_factorial m r).symm

def facet (m r : ℕ) (x : ℝ) :=
  (m.choose 3:ℝ) * (basis (m-3) r x + basis (m-3) r (1-x))
def facetCode (m r n i : ℕ) :=
  let a := direct n i
  let b := reverse n i
  cn (binom m 3 * binom (m-3) r) * (a^r*b^(m-3-r) + b^r*a^(m-3-r))

theorem facet_val (m r n i : ℕ) (h : i < n) (x : ℝ) :
    (facetCode m r n i).val x = facet m r (((i:ℝ)+x)/n) := by
  simp only [facetCode,facet,basis,val_mul,val_add,val_pow,val_const,binom_eq,Nat.cast_mul,
    val_direct,val_reverse _ _ h,sub_sub_cancel]
  ring

def cap (m r : ℕ) := 2*(r+1)*(m-r-2)
def deficit (m r : ℕ) (x : ℝ) :=
  total (List.range (r+1)) (fun j => (cap m j:ℝ)-facet m j x)

def deficitCode (m r n i : ℕ) :=
  calcSum (List.range (r+1)) (fun j => cn (cap m j) - facetCode m j n i)

theorem deficit_val (m r n i : ℕ) (h : i < n) (x : ℝ) :
    (deficitCode m r n i).val x = deficit m r (((i:ℝ)+x)/n) := by
  simp only [deficitCode,deficit,total,val_sum,val_sub,val_const,facet_val _ _ _ _ h]

def depth (m r : ℕ) (x : ℝ) :=
  (facet m r x - cap m r + total (List.range (r+1))
    (fun j => 2 / ((j+1)*(j+2):ℕ) * deficit m j x)) / cap m r
def depthCode (m r n i : ℕ) :=
  (facetCode m r n i - cn (cap m r) + calcSum (List.range (r+1))
    (fun j => frac 2 ((j+1)*(j+2)) * deficitCode m j n i)) * frac 1 (cap m r)

theorem depth_val (m r n i : ℕ) (h : i < n) (x : ℝ) :
    (depthCode m r n i).val x = depth m r (((i:ℝ)+x)/n) := by
  simp only [depthCode,depth,total,val_sum,val_sub,val_add,val_frac,val_const,val_mul,
    facet_val _ _ _ _ h,deficit_val _ _ _ _ h,Nat.cast_one,Nat.cast_ofNat,
    one_mul,div_eq_mul_inv]

end
end EpsNets3D.Transversals.Records
